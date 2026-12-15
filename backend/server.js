import express from "express";
import dotenv from "dotenv";
import multer from "multer";
import cors from "cors";
import fetch from "node-fetch";
import mongoose from "mongoose";
import { BlobServiceClient } from "@azure/storage-blob";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json({ limit: "10mb" }));
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://git-chat-gpt.vercel.app",
    ],
  })
);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// ---------------------- SERVER-SIDE SECURE CONFIG STORE ----------------------
const runtimeConfig = {
  azureGpt4Endpoint: process.env.AZURE_GPT4_ENDPOINT || "",
  azureGpt4Key: process.env.AZURE_API_KEY || "",
  deploymentName: process.env.AZURE_DEPLOYMENT_NAME || extractDeploymentFromUrl(process.env.AZURE_GPT4_ENDPOINT),
  azureVisionEndpoint: process.env.AZURE_VISION_ENDPOINT || "",
  azureVisionKey: process.env.AZURE_VISION_KEY || "",
};

function extractDeploymentFromUrl(url = "") {
  const match = url.match(/\/deployments\/([^/]+)/i);
  return match ? match[1] : "gpt-4.1";
}

function maskKey(key) {
  if (!key || key.length < 6) return "";
  return `••••••••••••••••${key.slice(-4)}`;
}

function resolveGpt4Url(endpoint, deploymentName) {
  const clean = (endpoint || "").trim().replace(/\/$/, "");
  if (!clean) return "";
  if (clean.includes("/chat/completions")) return clean;
  const deployment = (deploymentName || "gpt-4.1").trim();
  return `${clean}/openai/deployments/${deployment}/chat/completions?api-version=2025-01-01-preview`;
}

// ---------------------- OPTIONAL MONGODB & AZURE BLOB INIT ----------------------
let mongoConnected = false;
let ConversationModel = null;

if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
      mongoConnected = true;
      const conversationSchema = new mongoose.Schema(
        {
          title: String,
          hasImage: { type: Boolean, default: false },
          messages: [
            {
              sender: String,
              text: String,
              imageUrl: String,
              level: Number,
              ocrUsed: Boolean,
              timestamp: { type: Date, default: Date.now },
            },
          ],
        },
        { timestamps: true }
      );
      ConversationModel =
        mongoose.models.Conversation || mongoose.model("Conversation", conversationSchema);
      console.log("✅ MongoDB connected");
    })
    .catch((err) => console.warn("⚠️ MongoDB unavailable:", err.message));
}

let containerClient = null;
let blobConnected = false;

if (process.env.AZURE_STORAGE_CONNECTION_STRING) {
  try {
    const blobServiceClient = BlobServiceClient.fromConnectionString(
      process.env.AZURE_STORAGE_CONNECTION_STRING
    );
    const containerName = process.env.AZURE_STORAGE_CONTAINER || "screenshots";
    containerClient = blobServiceClient.getContainerClient(containerName);
    containerClient.createIfNotExists({ access: "blob" }).then(() => {
      blobConnected = true;
      console.log("✅ Azure Blob Storage connected");
    });
  } catch (err) {
    console.warn("⚠️ Azure Blob Storage unavailable:", err.message);
  }
}

async function uploadToBlobStorage(file) {
  if (!containerClient || !blobConnected) return null;
  const blobName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  await blockBlobClient.uploadData(file.buffer, {
    blobHTTPHeaders: { blobContentType: file.mimetype },
  });
  return blockBlobClient.url;
}

async function persistMessages(conversationId, newMessages, hasImage = false) {
  if (!mongoConnected || !ConversationModel) return null;
  if (conversationId && mongoose.Types.ObjectId.isValid(conversationId)) {
    const updated = await ConversationModel.findByIdAndUpdate(
      conversationId,
      {
        $push: { messages: { $each: newMessages } },
        ...(hasImage ? { $set: { hasImage: true } } : {}),
      },
      { new: true }
    );
    return updated?._id?.toString() || conversationId;
  }

  const firstUserMsg = newMessages.find((m) => m.sender === "user")?.text || "New Session";
  const created = await ConversationModel.create({
    title: firstUserMsg.slice(0, 48),
    hasImage,
    messages: newMessages,
  });
  return created._id.toString();
}

// ---------------------- AZURE SERVICE WRAPPERS ----------------------
function getLevelSystemInstruction(level, isImage = false) {
  const num = Number(level) || 3;
  if (num === 1) {
    return isImage
      ? "Return ONLY the exact answer, option letter/name, or final value. No extra words."
      : "Provide ONLY the direct answer or final value with zero extra explanation.";
  }
  if (num === 2) {
    return "Provide the answer followed by ONLY ONE concise sentence explaining why (under 50 words total).";
  }
  return "Provide a clear, structured, and thorough step-by-step explanation.";
}

async function extractOcrWithComputerVision(imageBuffer) {
  if (!runtimeConfig.azureVisionEndpoint || !runtimeConfig.azureVisionKey) return null;
  try {
    const base = runtimeConfig.azureVisionEndpoint.replace(/\/$/, "");
    const visionUrl = `${base}/computervision/imageanalysis:analyze?api-version=2024-02-01&features=read`;
    const res = await fetch(visionUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/octet-stream",
        "Ocp-Anim-Subscription-Key": runtimeConfig.azureVisionKey,
      },
      body: imageBuffer,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const lines = data?.readResult?.blocks?.flatMap((b) => b.lines?.map((l) => l.text) || []) || [];
    return lines.length > 0 ? lines.join("\n") : null;
  } catch {
    return null;
  }
}

async function callAzureGpt4({ messages, maxTokens = 600 }) {
  const targetUrl = resolveGpt4Url(
    runtimeConfig.azureGpt4Endpoint,
    runtimeConfig.deploymentName
  );
  if (!targetUrl || !runtimeConfig.azureGpt4Key) {
    const err = new Error("Azure GPT-4 credentials are not configured on the server.");
    err.statusCode = 400;
    throw err;
  }

  const response = await fetch(targetUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": runtimeConfig.azureGpt4Key,
    },
    body: JSON.stringify({
      messages,
      max_tokens: maxTokens,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    const err = new Error(data?.error?.message || `Azure GPT-4 HTTP ${response.status}`);
    err.statusCode = response.status;
    throw err;
  }

  return data.choices?.[0]?.message?.content || "No response from GPT";
}

// ---------------------- API CONFIGURATION ENDPOINTS ----------------------
app.get("/api/config", (_req, res) => {
  res.json({
    azureGpt4Endpoint: runtimeConfig.azureGpt4Endpoint,
    deploymentName: runtimeConfig.deploymentName,
    azureVisionEndpoint: runtimeConfig.azureVisionEndpoint,
    maskedGpt4Key: maskKey(runtimeConfig.azureGpt4Key),
    maskedVisionKey: maskKey(runtimeConfig.azureVisionKey),
    gpt4Connected: Boolean(runtimeConfig.azureGpt4Endpoint && runtimeConfig.azureGpt4Key),
    visionConnected: Boolean(runtimeConfig.azureVisionEndpoint && runtimeConfig.azureVisionKey),
    mongoConnected,
    blobConnected,
  });
});

app.post("/api/config/test", async (req, res) => {
  const endpointToTest = req.body.azureGpt4Endpoint || runtimeConfig.azureGpt4Endpoint;
  const keyToTest = req.body.azureGpt4Key || runtimeConfig.azureGpt4Key;
  const deploymentToTest = req.body.deploymentName || runtimeConfig.deploymentName;

  let gpt4Ok = false;
  let message = "";

  try {
    const url = resolveGpt4Url(endpointToTest, deploymentToTest);
    if (!url || !keyToTest) {
      throw new Error("Missing Azure GPT-4 endpoint or API key.");
    }
    const ping = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": keyToTest },
      body: JSON.stringify({
        messages: [{ role: "user", content: "Reply with OK" }],
        max_tokens: 5,
      }),
    });
    if (!ping.ok) {
      const errBody = await ping.json().catch(() => ({}));
      throw new Error(errBody?.error?.message || `HTTP ${ping.status}`);
    }
    gpt4Ok = true;
    message = "Azure GPT-4 connection verified successfully.";
  } catch (err) {
    message = `Azure GPT-4 check failed: ${err.message}`;
  }

  const visionEndpoint = req.body.azureVisionEndpoint || runtimeConfig.azureVisionEndpoint;
  const visionKey = req.body.azureVisionKey || runtimeConfig.azureVisionKey;
  const visionOk = Boolean(visionEndpoint && visionKey);

  res.json({
    gpt4Connected: gpt4Ok,
    visionConnected: visionOk,
    mongoConnected,
    blobConnected,
    message,
  });
});

app.post("/api/config", (req, res) => {
  const {
    azureGpt4Endpoint,
    azureGpt4Key,
    deploymentName,
    azureVisionEndpoint,
    azureVisionKey,
  } = req.body;

  if (azureGpt4Endpoint !== undefined) runtimeConfig.azureGpt4Endpoint = azureGpt4Endpoint.trim();
  if (deploymentName !== undefined) runtimeConfig.deploymentName = deploymentName.trim();
  if (azureGpt4Key && azureGpt4Key.trim()) runtimeConfig.azureGpt4Key = azureGpt4Key.trim();

  if (azureVisionEndpoint !== undefined)
    runtimeConfig.azureVisionEndpoint = azureVisionEndpoint.trim();
  if (azureVisionKey && azureVisionKey.trim())
    runtimeConfig.azureVisionKey = azureVisionKey.trim();

  res.json({
    success: true,
    message: "Azure configuration updated securely on the server.",
  });
});

// ---------------------- CONVERSATION HISTORY ENDPOINTS ----------------------
app.get("/api/conversations", async (_req, res) => {
  if (!mongoConnected || !ConversationModel) {
    return res.json({ conversations: [] });
  }
  const conversations = await ConversationModel.find({})
    .select("_id title hasImage updatedAt")
    .sort({ updatedAt: -1 })
    .limit(30);
  res.json({ conversations });
});

app.get("/api/conversations/:id", async (req, res) => {
  if (!mongoConnected || !ConversationModel) {
    return res.status(404).json({ error: "Database persistence is not enabled." });
  }
  const conversation = await ConversationModel.findById(req.params.id);
  if (!conversation) return res.status(404).json({ error: "Conversation not found." });
  res.json({ conversation });
});

app.delete("/api/conversations/:id", async (req, res) => {
  if (!mongoConnected || !ConversationModel) {
    return res.json({ success: true });
  }
  await ConversationModel.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// ---------------------- CHAT ENDPOINT ----------------------
app.post("/api/chat", async (req, res, next) => {
  try {
    const { message, level = 3, conversationId = null } = req.body;
    if (!message) return res.status(400).json({ error: "Message is required" });

    const maxTokens = Number(level) === 1 ? 80 : Number(level) === 2 ? 140 : 700;
    const reply = await callAzureGpt4({
      messages: [
        { role: "system", content: getLevelSystemInstruction(level, false) },
        { role: "user", content: message },
      ],
      maxTokens,
    });

    const savedId = await persistMessages(conversationId, [
      { sender: "user", text: message, level: Number(level) },
      { sender: "bot", text: reply, level: Number(level) },
    ]);

    res.json({ reply, conversationId: savedId });
  } catch (err) {
    next(err);
  }
});

// ---------------------- SCREENSHOT UPLOAD + GPT (WITH LEVEL & OCR) ----------------------
app.post("/api/upload-screenshot", upload.single("screenshot"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const level = Number(req.body.level) || 1;
    const userPrompt = (req.body.prompt || "").trim();
    const conversationId = req.body.conversationId || null;

    // 1. Optional Azure Blob upload + Optional Computer Vision OCR token optimization
    const [blobUrl, ocrText] = await Promise.all([
      uploadToBlobStorage(req.file),
      extractOcrWithComputerVision(req.file.buffer),
    ]);

    const instruction = getLevelSystemInstruction(level, true);
    const combinedPrompt = [
      instruction,
      userPrompt ? `User Question: ${userPrompt}` : "",
      ocrText ? `Extracted OCR Context:\n${ocrText}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const base64Image = req.file.buffer.toString("base64");
    const mimeType = req.file.mimetype;
    const maxTokens = level === 1 ? 100 : level === 2 ? 160 : 850;

    const gptReply = await callAzureGpt4({
      messages: [
        {
          role: "system",
          content: "You are an assistant that analyzes screenshots and provides accurate insights.",
        },
        {
          role: "user",
          content: [
            { type: "text", text: combinedPrompt },
            {
              type: "image_url",
              image_url: { url: `data:${mimeType};base64,${base64Image}` },
            },
          ],
        },
      ],
      maxTokens,
    });

    const savedId = await persistMessages(
      conversationId,
      [
        {
          sender: "user",
          text: userPrompt || "Analyze attached screenshot",
          imageUrl: blobUrl || null,
          level,
        },
        {
          sender: "bot",
          text: gptReply,
          level,
          ocrUsed: Boolean(ocrText),
        },
      ],
      true
    );

    res.json({
      message: "Screenshot processed successfully",
      gptReply,
      imageUrl: blobUrl,
      ocrText,
      conversationId: savedId,
    });
  } catch (err) {
    next(err);
  }
});

// ---------------------- CENTRALIZED ERROR HANDLER ----------------------
app.use((err, _req, res, _next) => {
  console.error("Server Error:", err.message);
  const status = err.statusCode || 500;
  res.status(status).json({
    error: err.message || "Internal server error",
    reply: `⚠️ ${err.message || "Error connecting to Azure GPT-4"}`,
  });
});

// ---------------------- START SERVER ----------------------
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});