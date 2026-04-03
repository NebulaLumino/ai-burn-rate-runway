"use client";
import {useState} from "react";

export default function HomePage() {
  const [formData, setFormData] = useState<Record<string,string>>({});
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const r = await fetch("/api/generate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(formData),
      });
      const d = await r.json();
      setOutput(d.result || "No output.");
    } catch {
      setOutput("Error generating output.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-200 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-orange-400 mb-3">AI Startup Burn Rate & Runway Calculator</h1>
          <p className="text-gray-400">Fill in the form below to generate startup content.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 mb-8">
          <div key="monthly_revenue">
            <label className="block text-sm font-medium text-gray-300 mb-1">Monthly Revenue ($)</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-orange-500 placeholder-gray-600 text-sm`}
              value={formData["monthly_revenue"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["monthly_revenue"]: e.target.value}))}
              required
            />
          </div>
          <div key="monthly_expenses">
            <label className="block text-sm font-medium text-gray-300 mb-1">Monthly Expenses ($)</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-orange-500 placeholder-gray-600 text-sm`}
              value={formData["monthly_expenses"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["monthly_expenses"]: e.target.value}))}
              required
            />
          </div>
          <div key="team_size">
            <label className="block text-sm font-medium text-gray-300 mb-1">Team Size</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-orange-500 placeholder-gray-600 text-sm`}
              value={formData["team_size"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["team_size"]: e.target.value}))}
              required
            />
          </div>
          <div key="funding_stage">
            <label className="block text-sm font-medium text-gray-300 mb-1">Funding Stage</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-orange-500 placeholder-gray-600 text-sm`}
              value={formData["funding_stage"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["funding_stage"]: e.target.value}))}
              required
            />
          </div>
          <div key="target_runway_months">
            <label className="block text-sm font-medium text-gray-300 mb-1">Target Runway (months)</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-orange-500 placeholder-gray-600 text-sm`}
              value={formData["target_runway_months"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["target_runway_months"]: e.target.value}))}
              required
            />
          </div>
          <div key="revenue_growth">
            <label className="block text-sm font-medium text-gray-300 mb-1">Expected Monthly Revenue Growth (%)</label>
            <input
              type="text"
              className={`w-full bg-gray-900 border border-gray-700 rounded px-3 py-2.5 text-gray-200 focus:outline-none focus:border-orange-500 placeholder-gray-600 text-sm`}
              value={formData["revenue_growth"] ?? ""}
              onChange={e => setFormData(p => ({...p, ["revenue_growth"]: e.target.value}))}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50`}
          >
            {loading ? "Generating..." : "Generate Output"}
          </button>
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 whitespace-pre-wrap text-sm leading-relaxed text-gray-300">
            {output}
          </div>
        )}
      </div>
    </div>
  );
}
