"use client";

import {
  Award,
  BookOpen,
  Briefcase,
  Compass,
  FileEdit,
  GraduationCap,
  Layers,
  Mail,
  MessageSquareQuote,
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
    analyticsService
      .getDashboard()
      .then((res) => setData(res.data.data))
      .catch(() => toast.error("Unable to load dashboard analytics"))
      .finally(() => setLoading(false));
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
        <div className="p-10 text-center text-sm text-[#64748B]">
          Loading dashboard metrics...
        </div>
      ) : (
        <div className="space-y-8">
          {/* Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className={`rounded-xl border p-4 transition hover:border-[#B8924A] ${
                    card.highlight
                      ? "bg-[#0B192C] text-white border-[#0B192C]"
                      : "bg-white border-[#E7E4DC]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon
                      className={`w-4 h-4 ${
                        card.highlight ? "text-[#C9A45C]" : "text-[#B8924A]"
                      }`}
                    />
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

          {/* Content Summary Chart & Recent Activities */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E7E4DC] p-6">
              <h2 className="font-editorial text-xl font-bold text-[#0B192C] mb-1">
                Content Distribution Across Modules
              </h2>
              <p className="text-xs text-[#64748B] mb-5">
                Live record counts stored in MongoDB
              </p>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.contentDistribution || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7E4DC" />
                    <XAxis dataKey="module" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#0B192C" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E7E4DC] p-6">
              <h2 className="font-editorial text-xl font-bold text-[#0B192C] mb-4">
                Recent Admin Activities
              </h2>
              {data?.recentActivities && data.recentActivities.length > 0 ? (
                <div className="space-y-3">
                  {data.recentActivities.map((act) => (
                    <div
                      key={act._id}
                      className="rounded-lg bg-[#FAF9F6] border border-[#E7E4DC] px-3.5 py-2.5"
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
            <div className="rounded-2xl bg-white border border-[#E7E4DC] p-6">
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
                      className="block rounded-xl border border-[#E7E4DC] p-3.5 hover:border-[#B8924A] transition"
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

            <div className="rounded-2xl bg-white border border-[#E7E4DC] p-6">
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
                      className="block rounded-xl border border-[#E7E4DC] p-3.5 hover:border-[#B8924A] transition"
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
