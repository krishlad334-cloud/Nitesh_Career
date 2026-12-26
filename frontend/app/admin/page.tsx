"use client";

import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  FileCheck2,
  FileEdit,
  GraduationCap,
  Layers,
  Mail,
  MessageSquareQuote,
  Plus,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { analyticsService } from "@/services";
import type { DashboardAnalytics } from "@/types";
import { formatDate } from "@/utils/format";

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    analyticsService
      .getDashboard()
      .then((res) => {
        if (active) setData(res.data.data);
      })
      .catch((err: unknown) => {
        if (!active) return;
        const status = (err as { response?: { status?: number } })?.response?.status;
        if (status !== 401) {
          toast.error("Unable to load dashboard analytics");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const counts = data?.counts;

  const statCards = [
    { label: "Published Blogs", value: counts?.publishedBlogs ?? 0, icon: BookOpen, href: "/admin/blogs" },
    { label: "Draft Blogs", value: counts?.draftBlogs ?? 0, icon: FileEdit, href: "/admin/blogs" },
    { label: "Career Timeline", value: counts?.careerEntries ?? 0, icon: Compass, href: "/admin/career" },
    { label: "Education Records", value: counts?.educationRecords ?? 0, icon: GraduationCap, href: "/admin/education" },
    { label: "Skills", value: counts?.skillsCount ?? 0, icon: Layers, href: "/admin/skills" },
    { label: "Experience", value: counts?.experienceRecords ?? 0, icon: Briefcase, href: "/admin/experience" },
    { label: "Achievements", value: counts?.achievementsCount ?? 0, icon: Award, href: "/admin/achievements" },
    { label: "Testimonials", value: counts?.testimonialsCount ?? 0, icon: MessageSquareQuote, href: "/admin/testimonials" },
    { label: "Total Messages", value: counts?.totalMessages ?? 0, icon: Mail, href: "/admin/messages" },
    { label: "Unread Messages", value: counts?.unreadMessages ?? 0, icon: Mail, href: "/admin/messages", highlight: true },
    { label: "Subscribers", value: counts?.newsletterSubscribers ?? 0, icon: Users, href: "/admin/newsletter" },
  ];

  return (
    <AdminShell
      title="Dashboard Overview"
      description="Live summary of portfolio content, enquiries, and recent publishing activity."
    >
      {loading ? (
        <div className="space-y-6">
          <div className="h-24 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-24 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse" />
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-7">
          {/* Quick Actions Banner */}
          <div className="rounded-2xl bg-[#0B192C] text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
            <div>
              <p className="text-[11px] font-manrope uppercase tracking-[0.18em] text-[#C9A45C] font-semibold">
                Quick Actions
              </p>
              <h2 className="font-editorial text-xl font-bold mt-0.5">
                Manage your portfolio & insights
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
              <Link
                href="/admin/blogs/new"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl bg-[#B8924A] text-white text-xs font-semibold hover:bg-[#9F7A34] transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Write Article</span>
              </Link>
              <Link
                href="/admin/profile"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl bg-[#102542] border border-[#1B365D] text-xs font-medium text-slate-200 hover:border-[#C9A45C] hover:text-white transition"
              >
                <User className="w-3.5 h-3.5 text-[#C9A45C]" />
                <span>Edit Profile</span>
              </Link>
              <Link
                href="/admin/resume"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl bg-[#102542] border border-[#1B365D] text-xs font-medium text-slate-200 hover:border-[#C9A45C] hover:text-white transition"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-[#C9A45C]" />
                <span>Resume</span>
              </Link>
              <Link
                href="/admin/messages"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl bg-[#102542] border border-[#1B365D] text-xs font-medium text-slate-200 hover:border-[#C9A45C] hover:text-white transition"
              >
                <Mail className="w-3.5 h-3.5 text-[#C9A45C]" />
                <span>Inbox ({counts?.unreadMessages ?? 0})</span>
              </Link>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className={`group rounded-2xl border p-4 transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-[#B8924A] ${
                    card.highlight
                      ? "bg-[#0B192C] text-white border-[#0B192C]"
                      : "bg-white border-[#E2E8F0]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        card.highlight
                          ? "bg-[#102542] text-[#C9A45C]"
                          : "bg-[#F6EFE0] text-[#9F7A34] group-hover:bg-[#0B192C] group-hover:text-[#C9A45C] transition-colors"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="font-editorial text-2xl font-bold">{card.value}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      card.highlight ? "text-slate-300" : "text-[#64748B]"
                    }`}
                  >
                    {card.label}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* Portfolio Launch Readiness */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
                  Portfolio Launch Readiness
                </h2>
                <p className="text-xs text-[#64748B]">
                  Quick checklist before sharing your portfolio publicly
                </p>
              </div>
              <span className="text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#9F7A34] bg-[#F6EFE0] px-2.5 py-1 rounded-full">
                Action Guide
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  title: "Manage Account Security",
                  hint: "Update login credentials anytime",
                  href: "/admin/account",
                  done: true,
                },
                {
                  title: "Verify Profile & Portrait",
                  hint: "Edit intro text, tags & photo",
                  href: "/admin/profile",
                  done: true,
                },
                {
                  title: "About Me & Story",
                  hint: "Update biography & milestones",
                  href: "/admin/about",
                  done: (counts?.publishedBlogs ?? 0) > 0,
                },
                {
                  title: "Official Resume PDF",
                  hint: "Upload PDF or test fallback",
                  href: "/admin/resume",
                  done: (counts?.experienceRecords ?? 0) > 0,
                },
              ].map((step) => (
                <Link
                  key={step.title}
                  href={step.href}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 hover:border-[#B8924A] hover:bg-white transition flex items-start gap-2.5"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      step.done ? "text-emerald-600" : "text-[#B8924A]"
                    }`}
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#0B192C]">{step.title}</p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">{step.hint}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Content Summary Chart & Recent Activities */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-6">
              <h2 className="font-editorial text-xl font-bold text-[#0B192C] mb-1">
                Content Distribution Across Modules
              </h2>
              <p className="text-xs text-[#64748B] mb-5">
                Live record counts stored in MongoDB
              </p>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.contentDistribution || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="module" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#0B192C" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E8F0] p-6">
              <h2 className="font-editorial text-xl font-bold text-[#0B192C] mb-4">
                Recent Admin Activities
              </h2>
              {data?.recentActivities && data.recentActivities.length > 0 ? (
                <div className="space-y-3">
                  {data.recentActivities.map((act) => (
                    <div
                      key={act._id}
                      className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                        <span className="font-semibold text-[#9F7A34]">
                          {act.module} • {act.action}
                        </span>
                        <span>{formatDate(act.createdAt)}</span>
                      </div>
                      <p className="text-xs text-[#1E293B] mt-1">{act.summary}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#64748B]">No recorded activities yet.</p>
              )}
            </div>
          </div>

          {/* Recent Contact Enquiries & Latest Published Blogs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
                  Recent Contact Enquiries
                </h2>
                <Link
                  href="/admin/messages"
                  className="text-xs font-semibold text-[#9F7A34] hover:underline"
                >
                  Open Inbox →
                </Link>
              </div>
              {data?.recentEnquiries && data.recentEnquiries.length > 0 ? (
                <div className="space-y-3">
                  {data.recentEnquiries.map((msg) => (
                    <Link
                      key={msg._id}
                      href="/admin/messages"
                      className="block rounded-xl border border-[#E2E8F0] p-3.5 hover:border-[#B8924A] transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm text-[#0B192C]">
                          {msg.subject}
                        </p>
                        {!msg.isRead && (
                          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                            Unread
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#64748B] mt-1">
                        {msg.fullName} ({msg.email}) • {formatDate(msg.createdAt)}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#64748B]">No contact enquiries received yet.</p>
              )}
            </div>

            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
                  Latest Published Blogs
                </h2>
                <Link
                  href="/admin/blogs/new"
                  className="text-xs font-semibold text-[#9F7A34] hover:underline"
                >
                  + Write Article
                </Link>
              </div>
              {data?.latestPublishedBlogs && data.latestPublishedBlogs.length > 0 ? (
                <div className="space-y-3">
                  {data.latestPublishedBlogs.map((blog) => (
                    <Link
                      key={blog._id}
                      href={`/admin/blogs/${blog._id}`}
                      className="block rounded-xl border border-[#E2E8F0] p-3.5 hover:border-[#B8924A] transition"
                    >
                      <p className="font-semibold text-sm text-[#0B192C]">
                        {blog.title}
                      </p>
                      <p className="text-xs text-[#64748B] mt-1">
                        {formatDate(blog.publishedAt || blog.createdAt)} •{" "}
                        {blog.viewsCount} views
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#64748B]">No published articles yet.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
