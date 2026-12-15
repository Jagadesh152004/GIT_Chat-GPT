import { useState, useEffect } from "react";
import {
  KeyRound,
  Database,
  HardDrive,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Save,
  ShieldCheck,
  Server,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { apiService } from "../services/api";

const StatusPill = ({ connected, labelConnected = "Connected", labelDisconnected = "Not Configured" }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
      connected
        ? "bg-violet-600/20 text-violet-300 border border-violet-500/40"
        : "bg-amber-500/10 text-amber-300 border border-amber-500/30"
    }`}
  >
    <span
      className={`h-1.5 w-1.5 rounded-full ${
        connected ? "bg-emerald-400" : "bg-amber-400"
      }`}
    />
    {connected ? labelConnected : labelDisconnected}
  </span>
);

const Settings = () => {
  const [form, setForm] = useState({
    azureGpt4Endpoint: "",
    azureGpt4Key: "",
    deploymentName: "",
    azureVisionEndpoint: "",
    azureVisionKey: "",
  });

  const [status, setStatus] = useState({
    gpt4Connected: false,
    visionConnected: false,
    mongoConnected: false,
    blobConnected: false,
    maskedGpt4Key: "",
    maskedVisionKey: "",
  });

  const [testing, setTesting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const loadConfig = async () => {
    try {
      const data = await apiService.getConfigStatus();
      setStatus((prev) => ({ ...prev, ...data }));
      setForm((prev) => ({
        ...prev,
        azureGpt4Endpoint: data.azureGpt4Endpoint || "",
        deploymentName: data.deploymentName || "",
        azureVisionEndpoint: data.azureVisionEndpoint || "",
        azureGpt4Key: "", // Never populate raw secrets back into inputs
        azureVisionKey: "",
      }));
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Unable to fetch server configuration status.",
      });
    }
  };

  useEffect(() => {
    loadConfig();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setFeedback({ type: "", text: "" });
    try {
      const res = await apiService.testConnections(form);
      setStatus((prev) => ({
        ...prev,
        gpt4Connected: res.gpt4Connected,
        visionConnected: res.visionConnected,
        mongoConnected: res.mongoConnected,
        blobConnected: res.blobConnected,
      }));
      setFeedback({
        type: res.gpt4Connected ? "success" : "error",
        text: res.message || "Connection diagnostics completed.",
      });
    } catch (err) {
      setFeedback({ type: "error", text: err.message || "Connection test failed." });
    } finally {
      setTesting(false);
    }
  };

  const handleSaveConfiguration = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: "", text: "" });
    try {
      const res = await apiService.saveConfiguration(form);
      setFeedback({
        type: "success",
        text: res.message || "Configuration saved securely on the server.",
      });
      // Clear raw inputs and reload masked values
      await loadConfig();
    } catch (err) {
      setFeedback({ type: "error", text: err.message || "Failed to save configuration." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout mode="dashboard" pageTitle="API & Cloud Configuration">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Developer Header (Matches Screenshot 2) */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">Developer API Configuration</h1>
            <p className="mt-1 text-sm text-slate-400">
              Manage Azure AI Foundry, Computer Vision, and cloud storage connections securely on
              your Express backend.
            </p>
          </div>

          <button
            type="button"
            disabled={testing}
            onClick={handleTestConnection}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-600/15 px-4 py-2.5 text-xs font-semibold text-violet-200 transition hover:bg-violet-600/25 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${testing ? "animate-spin" : ""}`} />
            {testing ? "Testing Services..." : "Test Connection"}
          </button>
        </div>

        {/* Feedback Banner */}
        {feedback.text && (
          <div
            className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
              feedback.type === "success"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-rose-500/40 bg-rose-500/10 text-rose-300"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Service Health Overview Card (Matches "Usage & Limits" Panel in Screenshot 2) */}
        <div className="rounded-2xl border border-subtle bg-[#0F0F16] p-6">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white">
            <Server className="h-4 w-4 text-violet-400" />
            Infrastructure Connection Status
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-subtle bg-[#07070B] p-4">
              <div className="text-xs text-slate-400">Azure GPT-4</div>
              <div className="mt-2">
                <StatusPill connected={status.gpt4Connected} />
              </div>
            </div>

            <div className="rounded-xl border border-subtle bg-[#07070B] p-4">
              <div className="text-xs text-slate-400">Computer Vision</div>
              <div className="mt-2">
                <StatusPill connected={status.visionConnected} />
              </div>
            </div>

            <div className="rounded-xl border border-subtle bg-[#07070B] p-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Database className="h-3.5 w-3.5 text-violet-400" />
                MongoDB Database
              </div>
              <div className="mt-2">
                <StatusPill
                  connected={status.mongoConnected}
                  labelConnected="Connected"
                  labelDisconnected="Disconnected"
                />
              </div>
            </div>

            <div className="rounded-xl border border-subtle bg-[#07070B] p-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <HardDrive className="h-3.5 w-3.5 text-violet-400" />
                Azure Blob Storage
              </div>
              <div className="mt-2">
                <StatusPill
                  connected={status.blobConnected}
                  labelConnected="Connected"
                  labelDisconnected="Disconnected"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Credentials Configuration Card (Matches "API Keys" Panel in Screenshot 2) */}
        <form
          onSubmit={handleSaveConfiguration}
          className="rounded-2xl border border-subtle bg-[#0F0F16] p-6 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-subtle pb-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <KeyRound className="h-4 w-4 text-violet-400" />
                Azure AI Foundry & Vision Credentials
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                Secrets are transmitted directly to the Express server and never stored in
                localStorage.
              </p>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-violet-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Configuration"}
            </button>
          </div>

          {/* Azure GPT-4 Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-violet-300">
              Azure GPT-4 Configuration
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Azure GPT-4 Endpoint
                </label>
                <input
                  type="url"
                  name="azureGpt4Endpoint"
                  value={form.azureGpt4Endpoint}
                  onChange={handleChange}
                  placeholder="https://your-resource.cognitiveservices.azure.com"
                  className="w-full rounded-xl border border-subtle bg-[#07070B] px-3.5 py-2.5 font-mono text-xs text-white placeholder-slate-600 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Deployment Name
                </label>
                <input
                  type="text"
                  name="deploymentName"
                  value={form.deploymentName}
                  onChange={handleChange}
                  placeholder="gpt-4.1"
                  className="w-full rounded-xl border border-subtle bg-[#07070B] px-3.5 py-2.5 font-mono text-xs text-white placeholder-slate-600 focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium text-slate-300">
                  Azure GPT-4 API Key
                </label>
                {status.maskedGpt4Key && (
                  <span className="font-mono text-[11px] text-emerald-400">
                    Saved Key: {status.maskedGpt4Key}
                  </span>
                )}
              </div>
              <input
                type="password"
                name="azureGpt4Key"
                value={form.azureGpt4Key}
                onChange={handleChange}
                autoComplete="new-password"
                placeholder={
                  status.maskedGpt4Key
                    ? "Enter a new key to rotate existing secret"
                    : "Paste your Azure GPT-4 API key"
                }
                className="w-full rounded-xl border border-subtle bg-[#07070B] px-3.5 py-2.5 font-mono text-xs text-white placeholder-slate-600 focus:border-violet-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Azure Computer Vision Section */}
          <div className="space-y-4 border-t border-subtle pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-violet-300">
              Azure Computer Vision Configuration
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Azure Computer Vision Endpoint
                </label>
                <input
                  type="url"
                  name="azureVisionEndpoint"
                  value={form.azureVisionEndpoint}
                  onChange={handleChange}
                  placeholder="https://your-vision.cognitiveservices.azure.com"
                  className="w-full rounded-xl border border-subtle bg-[#07070B] px-3.5 py-2.5 font-mono text-xs text-white placeholder-slate-600 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-300">
                    Azure Computer Vision API Key
                  </label>
                  {status.maskedVisionKey && (
                    <span className="font-mono text-[11px] text-emerald-400">
                      Saved Key: {status.maskedVisionKey}
                    </span>
                  )}
                </div>
                <input
                  type="password"
                  name="azureVisionKey"
                  value={form.azureVisionKey}
                  onChange={handleChange}
                  autoComplete="new-password"
                  placeholder={
                    status.maskedVisionKey
                      ? "Enter a new key to rotate existing secret"
                      : "Paste your Computer Vision API key"
                  }
                  className="w-full rounded-xl border border-subtle bg-[#07070B] px-3.5 py-2.5 font-mono text-xs text-white placeholder-slate-600 focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </form>

        {/* Security Assurance Card (Matches "How to Use the API" Panel in Screenshot 2) */}
        <div className="rounded-2xl border border-violet-500/30 bg-[#0F0F16] p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
            <ShieldCheck className="h-4 w-4 text-violet-400" />
            Credential Security Architecture
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                1
              </span>
              <p className="text-xs leading-relaxed text-slate-400">
                <strong className="text-slate-200">Zero Browser Persistence:</strong> API keys are
                never saved in <code>localStorage</code>, <code>sessionStorage</code>, or client
                bundles.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                2
              </span>
              <p className="text-xs leading-relaxed text-slate-400">
                <strong className="text-slate-200">Server-Side Execution:</strong> All Azure GPT-4
                and Computer Vision requests are authenticated exclusively by Node.js/Express.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                3
              </span>
              <p className="text-xs leading-relaxed text-slate-400">
                <strong className="text-slate-200">Masked Verification:</strong> Once saved, the
                API returns only the final 4 characters so full secrets cannot be read back.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Settings;