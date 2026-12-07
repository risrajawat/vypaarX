"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/form-elements";
import { Building2, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";

export default function ClientProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isDemoWorkspace, setIsDemoWorkspace] = useState(false);
  const [customerStatus, setCustomerStatus] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    city: "",
    state: "",
    phone: "",
    website: "",
    instagram: "",
    facebook: "",
    linkedin: "",
    description: "",
  });

  useEffect(() => {
    fetch("/api/businesses/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.business) {
          const b = data.business;
          setIsDemoWorkspace(Boolean(b.isDemoWorkspace));
          setCustomerStatus(b.customerStatus || "");
          setFormData({
            name: b.name || "",
            category: b.category || "",
            city: b.city || "",
            state: b.state || "",
            phone: b.phone || "",
            website: b.website || "",
            instagram: b.instagram || "",
            facebook: b.facebook || "",
            linkedin: b.linkedin || "",
            description: b.description || "",
          });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/businesses/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: "Business details updated successfully!" });
      } else {
        setMessage({ type: "error", text: data.error || "Failed to update profile." });
      }
    } catch (e) {
      setMessage({ type: "error", text: "An error occurred. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-sm text-slate-500">Loading profile...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-2">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${
            isDemoWorkspace
              ? "border-amber-200 bg-amber-50 text-amber-800"
              : "border-blue-200 bg-blue-50 text-blue-700"
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          {isDemoWorkspace
            ? `DEMO CLIENT WORKSPACE (${customerStatus || "PROSPECT"})`
            : "BUSINESS & DOMAIN SETTINGS"}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">My Business Profile</h1>
        <p className="text-xs text-slate-500">
          {isDemoWorkspace
            ? "Approved business identity and neutral placeholder settings for this demo workspace."
            : "Manage your official business information, social profiles, and public catalog metadata."}
        </p>
      </div>

      {message && (
        <div
          className={`p-4 rounded-xl border text-xs font-medium flex items-center gap-2 ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : "bg-red-50 text-red-800 border-red-200"
          }`}
        >
          {message.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{message.text}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Business / Brand Name</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="category">Business Category</Label>
              <Input
                id="category"
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone / WhatsApp Line</Label>
              <Input
                id="phone"
                placeholder="Not provided"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                required
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="website">Official Website URL</Label>
              <Input
                id="website"
                placeholder="https://..."
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="instagram">Instagram Account</Label>
              <Input
                id="instagram"
                placeholder="@handle"
                value={formData.instagram}
                onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="linkedin">Professional Profile (LinkedIn)</Label>
              {formData.linkedin && (
                <a
                  href={formData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
                >
                  Open Profile <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <Input
              id="linkedin"
              placeholder="https://www.linkedin.com/in/..."
              value={formData.linkedin}
              onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Business & Product Story</Label>
            <Textarea
              id="description"
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="pt-3 flex justify-end">
            <Button type="submit" variant="brand" isLoading={saving}>
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
