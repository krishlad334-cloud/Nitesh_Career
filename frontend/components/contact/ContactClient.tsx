"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { SectionHeading } from "@/components/shared/MotionPrimitives";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { contactService } from "@/services";
import type { Profile } from "@/types";
import { buildWhatsAppUrl, DEFAULT_CONTACT } from "@/utils/contact";

const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(2, "Please enter a subject"),
  enquiryType: z.string().min(2, "Please choose an enquiry type"),
  message: z.string().min(10, "Please provide at least 10 characters in your message"),
  website: z.string().optional(), // honeypot
});

type ContactFormValues = z.infer<typeof contactSchema>;

const ENQUIRY_TYPES = [
  "Accounting & Finance Advisory",
  "Taxation & GST Consultation",
  "TimePe Software Demo & Setup",
  "Professional Collaboration",
  "Business Enquiry",
  "General Enquiry",
] as const;

export function ContactClient({
  profile,
  initialEnquiryType,
}: {
  profile: Profile | null;
  initialEnquiryType?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [lastLead, setLastLead] = useState<ContactFormValues | null>(null);

  const matchedType =
    ENQUIRY_TYPES.find(
      (opt) => opt.toLowerCase() === (initialEnquiryType || "").trim().toLowerCase()
    ) || "Accounting & Finance Advisory";

  const contactEmail = profile?.email || DEFAULT_CONTACT.email;
  const contactPhone =
    profile?.phone && !/00000|placeholder/i.test(profile.phone)
      ? profile.phone
      : DEFAULT_CONTACT.phone;
  const linkedInUrl = profile?.linkedInUrl || DEFAULT_CONTACT.linkedInUrl;

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      enquiryType: matchedType,
      website: "",
    },
  });

  const formatLeadForWhatsApp = (data: Partial<ContactFormValues>) => {
    const parts = ["Hello Nitesh ji, I am reaching out from your website."];
    if (data.fullName) parts.push(`Name: ${data.fullName}`);
    if (data.email) parts.push(`Email: ${data.email}`);
    if (data.phone) parts.push(`Phone: ${data.phone}`);
    if (data.enquiryType) parts.push(`Enquiry: ${data.enquiryType}`);
    if (data.subject) parts.push(`Subject: ${data.subject}`);
    if (data.message) parts.push(`Message: ${data.message}`);
    return buildWhatsAppUrl(contactPhone, parts.join("\n"));
  };

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const res = await contactService.submit(values);
      toast.success(res.data.message || "Your enquiry has been sent.");
      setLastLead(values);
      setSubmitted(true);
      reset();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Unable to send your message right now. Please try again.";
      toast.error(msg);
    }
  };

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact & Let's Connect"
          description="Reach out for accounting consultations, professional collaborations, advisory discussions, or general enquiries."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Contact Info Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0B192C] text-white p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xl">
              <div>
                <p className="text-xs font-manrope uppercase tracking-[0.2em] text-[#C9A45C] font-semibold">
                  Direct Contact
                </p>
                <h2 className="font-editorial text-2xl font-bold mt-1">
                  {profile?.fullName || "Nitesh Malviya"}
                </h2>
                <p className="text-sm text-slate-300 mt-1">
                  {profile?.designation || "Founder of TimePe Accounting Services"}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-start gap-3 text-slate-200 hover:text-[#C9A45C] transition"
                >
                  <Mail className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Professional Email</p>
                    <p className="font-medium break-all">{contactEmail}</p>
                  </div>
                </a>

                <a
                  href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                  className="flex items-start gap-3 text-slate-200 hover:text-[#C9A45C] transition"
                >
                  <Phone className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Phone / WhatsApp</p>
                    <p className="font-medium">{contactPhone}</p>
                  </div>
                </a>

                {(profile?.officeAddress || profile?.location) && (
                  <div className="flex items-start gap-3 text-slate-200">
                    <MapPin className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Office / Location</p>
                      <p className="font-medium">
                        {profile.officeAddress || profile.location}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#1B365D] flex flex-wrap gap-2.5 sm:gap-3">
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B8924A] text-white text-xs font-semibold hover:bg-[#9F7A34] transition"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Directly</span>
                </a>
                <a
                  href={buildWhatsAppUrl(contactPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#102542] border border-[#1B365D] text-white text-xs font-semibold hover:border-[#C9A45C] transition"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-7 md:p-10 shadow-xs">
            {submitted && (
              <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-900">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Enquiry Received</p>
                    <p className="text-xs text-emerald-700 mt-0.5">
                      Thank you for writing in. Your enquiry has been recorded for review at {contactEmail}.
                    </p>
                  </div>
                </div>
                {lastLead && (
                  <a
                    href={formatLeadForWhatsApp(lastLead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold shrink-0 transition"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Also Send on WhatsApp</span>
                  </a>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {/* Hidden honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" type="text" tabIndex={-1} {...register("website")} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...register("fullName")}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm focus:outline-none focus:border-[#B8924A]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm focus:outline-none focus:border-[#B8924A]"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    {...register("phone")}
                    placeholder="+91 ..."
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm focus:outline-none focus:border-[#B8924A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                    Enquiry Type *
                  </label>
                  <select
                    {...register("enquiryType")}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm focus:outline-none focus:border-[#B8924A]"
                  >
                    {ENQUIRY_TYPES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                  Subject *
                </label>
                <input
                  type="text"
                  {...register("subject")}
                  placeholder="Brief subject of your enquiry"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm focus:outline-none focus:border-[#B8924A]"
                />
                {errors.subject && (
                  <p className="text-xs text-red-600 mt-1">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  {...register("message")}
                  placeholder="Share context or details about your enquiry..."
                  className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm focus:outline-none focus:border-[#B8924A]"
                />
                {errors.message && (
                  <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] transition disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{isSubmitting ? "Sending..." : "Submit Enquiry"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const url = formatLeadForWhatsApp(getValues());
                    window.open(url, "_blank", "noopener,noreferrer");
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1EBE5D] transition cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
