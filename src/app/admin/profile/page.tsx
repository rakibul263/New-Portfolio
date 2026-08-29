"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Save, User, FileText, CheckCircle2, MapPin, Mail, Phone, ExternalLink, Download } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminCard } from "@/components/admin/AdminCard";
import { FormField, TextInput, TextArea, SelectInput, Button } from "@/components/admin/FormControls";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useToast } from "@/components/admin/AdminToast";
import { ProfileData } from "@/types/cms";

export default function ProfileAdminPage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { success, error } = useToast();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/admin/profile");
      if (res.ok) {
        const data = await res.json();
        setProfile(data.profile);
      }
    } catch {
      error("Failed to load profile data.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    setSaving(true);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to update profile.");
      }

      success("Profile details saved successfully.");
    } catch (err: any) {
      error(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !profile) {
    return (
      <AdminLayout>
        <div className="py-20 text-center font-mono text-[#6B655D]">
          Loading profile configuration...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <form onSubmit={handleSave} className="space-y-6">
        <AdminPageHeader
          sectionNum="02. PROFILE"
          title="Personal Information & Identity"
          subtitle="Manage your identity, bio, contact details, profile avatars, and curriculum vitae."
          actions={
            <Button
              type="submit"
              variant="primary"
              loading={saving}
              icon={<Save size={14} />}
            >
              SAVE CHANGES
            </Button>
          }
        />

        {/* Live Identity Card Simulator */}
        <AdminCard title="Live Identity & Accreditation Preview" badge="SIMULATION">
          <div className="p-5 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212] dark:border-[#383530] rounded-xs shadow-xs flex flex-col md:flex-row items-center md:items-start justify-between gap-6 transition-colors">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
              <div className="relative w-20 h-20 rounded-full border-2 border-[#121212] dark:border-[#383530] overflow-hidden bg-[#EAE4D9] dark:bg-[#252528] shrink-0 shadow-sm">
                <Image
                  src={profile.profileImage || "/Hero_Photo.png"}
                  alt={profile.name}
                  fill
                  unoptimized
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <h3 className="font-serif text-xl font-bold text-[#121212] dark:text-[#FAF8F5]">{profile.name}</h3>
                  <span className="px-2 py-0.5 rounded-xs bg-[#16A34A]/10 border border-[#16A34A]/30 text-[9.5px] font-mono font-bold text-[#16A34A] dark:text-[#4ADE80] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#4ADE80] animate-pulse" />
                    <span>{profile.availabilityStatus.toUpperCase()}</span>
                  </span>
                </div>

                <p className="font-mono text-[11.5px] text-[#B8860B] dark:text-[#D4AF37] font-bold">
                  {profile.professionalTitle}
                </p>

                <p className="font-sans text-[12px] text-[#554F47] dark:text-[#C5BEB4] max-w-xl">
                  {profile.shortIntro || profile.tagline}
                </p>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-[11px] font-mono text-[#6B655D] dark:text-[#9A9188]">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} className="text-[#B8860B] dark:text-[#D4AF37]" />
                    <span>{profile.location}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail size={11} />
                    <span>{profile.email}</span>
                  </span>
                </div>
              </div>
            </div>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] font-mono text-[10.5px] font-bold tracking-wider uppercase rounded-xs hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] transition-colors shrink-0"
              >
                <Download size={12} />
                <span>TEST CV DOWNLOAD</span>
              </a>
            )}
          </div>
        </AdminCard>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Primary Details Card */}
            <AdminCard title="Identity & Title" badge="BIO">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="Full Name" required>
                  <TextInput
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    placeholder="e.g. MD. Rakibul Hasan"
                  />
                </FormField>

                <FormField label="Professional Title" required>
                  <TextInput
                    value={profile.professionalTitle}
                    onChange={(e) =>
                      setProfile({ ...profile, professionalTitle: e.target.value })
                    }
                    placeholder="e.g. Full Stack Developer & Systems Engineer"
                  />
                </FormField>

                <div className="sm:col-span-2">
                  <FormField label="Hero Tagline" helperText="Short punchy slogan">
                    <TextInput
                      value={profile.tagline}
                      onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                      placeholder="e.g. Building digital experiences. Craft. Code. Deploy. Impact."
                    />
                  </FormField>
                </div>

                <div className="sm:col-span-2">
                  <FormField label="Short Intro / Footer Bio">
                    <TextArea
                      rows={2}
                      value={profile.shortIntro}
                      onChange={(e) => setProfile({ ...profile, shortIntro: e.target.value })}
                      placeholder="Concise 1-2 sentence description for footer and quick intro"
                    />
                  </FormField>
                </div>

                <div className="sm:col-span-2">
                  <FormField label="Full About Description">
                    <TextArea
                      rows={4}
                      value={profile.aboutDescription}
                      onChange={(e) =>
                        setProfile({ ...profile, aboutDescription: e.target.value })
                      }
                      placeholder="Detailed background paragraph for the About section..."
                    />
                  </FormField>
                </div>

                <FormField label="Philosophy Quote">
                  <TextInput
                    value={profile.philosophyQuote}
                    onChange={(e) =>
                      setProfile({ ...profile, philosophyQuote: e.target.value })
                    }
                    placeholder="e.g. I don't just write code — I build solutions that solve real problems."
                  />
                </FormField>

                <FormField label="Colophon Signature Text">
                  <TextInput
                    value={profile.signatureText}
                    onChange={(e) =>
                      setProfile({ ...profile, signatureText: e.target.value })
                    }
                    placeholder="e.g. Rakibul Hasan"
                  />
                </FormField>
              </div>
            </AdminCard>

            {/* Contact & Location Card */}
            <AdminCard title="Location & Contact" badge="CHANNELS">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="Primary Email Address" required>
                  <TextInput
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    placeholder="e.g. rakibul.shuvo.dev@gmail.com"
                  />
                </FormField>

                <FormField label="Phone / WhatsApp Number">
                  <TextInput
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    placeholder="e.g. +880 1700 000000"
                  />
                </FormField>

                <FormField label="Geographic Location">
                  <TextInput
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    placeholder="e.g. Dhaka, Bangladesh"
                  />
                </FormField>

                <FormField label="Timezone">
                  <TextInput
                    value={profile.timezone}
                    onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
                    placeholder="e.g. Asia/Dhaka"
                  />
                </FormField>

                <FormField label="Availability Status">
                  <SelectInput
                    value={profile.availabilityStatus}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        availabilityStatus: e.target.value as any,
                      })
                    }
                    options={[
                      { label: "Available for Engagements", value: "available" },
                      { label: "Contract / Consulting Only", value: "contract_only" },
                      { label: "Currently Busy", value: "busy" },
                    ]}
                  />
                </FormField>

                <FormField label="Availability Banner Text">
                  <TextInput
                    value={profile.availabilityText}
                    onChange={(e) =>
                      setProfile({ ...profile, availabilityText: e.target.value })
                    }
                    placeholder="e.g. AVAILABLE FOR ENGINEERING ENGAGEMENTS"
                  />
                </FormField>
              </div>
            </AdminCard>
          </div>

          {/* Right 1 Col: Media & Uploads */}
          <div className="space-y-6">
            <AdminCard title="Profile Portrait" badge="ABOUT PAGE">
              <ImageUploadField
                label="About Page Photo"
                value={profile.profileImage}
                onChange={(url) => setProfile({ ...profile, profileImage: url })}
                aspectRatio="portrait"
                helperText="Appears on the About Page portrait frame"
              />
            </AdminCard>

            <AdminCard title="Hero Cutout" badge="HOMEPAGE">
              <ImageUploadField
                label="Hero Section Photo"
                value={profile.heroImage}
                onChange={(url) => setProfile({ ...profile, heroImage: url })}
                aspectRatio="portrait"
                helperText="Transparent PNG cutout for homepage hero"
              />
            </AdminCard>

            <AdminCard title="Curriculum Vitae (CV)" badge="DOCUMENT">
              <ImageUploadField
                label="Resume / CV PDF File"
                value={profile.resumeUrl}
                onChange={(url) => setProfile({ ...profile, resumeUrl: url })}
                aspectRatio="square"
                helperText="Linked directly to Download CV buttons"
              />
            </AdminCard>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}
