"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useRouter } from "next/navigation";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function ContactSection() {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSubmitting(true);
    setMessage("");

    const formData = new FormData(form.current);
    const data = Object.fromEntries(formData.entries());

    const templateParams = {
      name: data.user_name || "Website Visitor",
      email: data.user_email,
      title: data.form_type || "Main Contact Form",
      time: new Date().toLocaleString(),
      message: `
Form Type: ${data.form_type || "Main Contact Form"}
Name: ${data.user_name}
Company: ${data.company_name || "N/A"}
Email: ${data.user_email}
Phone/WhatsApp: ${phone || "N/A"}
Country: ${data.country || "N/A"}
Project Type: ${data.project_type || "N/A"}
Requirements: ${data.message}
      `.trim(),
    };

    emailjs
      .send(
        "service_8xl6sl8",
        "template_6hyqu88",
        templateParams,
        "QitSNHnMJiXkLPVB-",
      )
      .then(
        (result) => {
          form.current?.reset();
          router.push("/thank-you");
        },
        (error) => {
          setMessage("Failed to send message. Please try again later.");
          console.error(error);
        },
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section className="py-10 md:py-16 bg-gray-50" id="contact">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-8 md:mb-10 text-center md:text-left max-w-3xl">
          <div className="flex items-center justify-center md:justify-start gap-3 text-sm font-semibold text-red-600 italic uppercase tracking-widest mb-3">
            <div className="hidden md:block w-12 h-0.5 bg-red-600"></div>
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-3">
            Turning Waste Stream into a{" "}
            <em className="text-gray-700 font-medium  text-red-600 italic">
              Revenue System
            </em>
          </h2>
          <p className="text-base text-gray-600 leading-relaxed"
          style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
            Reduce Disposable Costs by up to 90%, Recover Resources, and Achieve
            Sustainable Operations with Advanced Sludge Drying Technology
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Info Card */}
          <div className="lg:col-span-5 bg-gray-900 text-white rounded-none md:rounded-none p-6 md:p-8 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between group">
            {/* Water Drop Ripple Animation */}
            <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden pointer-events-none flex items-center justify-center translate-x-1/3 -translate-y-1/4 opacity-40">
              <div className="absolute w-64 h-64 border border-red-500/60 rounded-none border-4 animate-[ripple_4s_linear_infinite]"></div>
              <div className="absolute w-64 h-64 border border-red-500/60 rounded-none border-4 animate-[ripple_4s_linear_infinite_1s]"></div>
              <div className="absolute w-64 h-64 border border-red-500/60 rounded-none border-4 animate-[ripple_4s_linear_infinite_2s]"></div>
              <div className="absolute w-64 h-64 border border-red-500/60 rounded-none border-4 animate-[ripple_4s_linear_infinite_3s]"></div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 rounded-none blur-[80px] -mr-20 -mt-20 z-0 transition-opacity duration-700 group-hover:opacity-100 opacity-60"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-red-500/10 rounded-none blur-[60px] -ml-10 -mb-10 z-0"></div>

            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-serif mb-6 md:mb-8 leading-tight">
                Reduce Waste
                <br />
                Recover Value.
              </h3>

              <div className="space-y-5">
                <div>
                  <div className="text-[11px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 ">
                    REACH US AT :
                  </div>
                  <div className="text-[15px] md:text-base font-medium text-gray-100 flex flex-wrap items-baseline gap-2 arial-font-family">
                    <a
                      href="tel:+919831173874"
                      className="hover:text-red-400  transition-colors"
                    >
                      +91 98311 73874
                    </a>
                    <span className="text-gray-400 text-[13px] font-normal">
                      (WhatsApp available)
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-1"
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                    Email
                  </div>
                  <div className="text-[15px] md:text-base font-medium text-gray-100"
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                    <a
                      href="mailto:info@gemdryers.com"
                      className="hover:text-red-400 transition-colors"
                     >
                      info@gemdryers.com
                    </a>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-1"
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                    Headquarters
                  </div>
                  <div className="text-sm md:text-[15px] font-medium text-gray-300 leading-relaxed"
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                    10/C Middleton Row, 3rd Floor
                    <br />
                    Kolkata 700071, India
                  </div>
                </div>

                <div>
                  <div className="text-[11px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-1"
                  style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                    Website
                  </div>
                  <div className="text-[15px] md:text-base font-medium text-gray-100">
                    <a
                      href="https://www.gemdrytech.com"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-red-400 transition-colors"
                     style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
                      www.gemdrytech.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-gray-800 relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-none bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 text-red-400 italic">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <div className="pt-0.5">
                  <div className="text-sm font-bold text-white mb-0.5"
                     style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                  >
                    Response Time
                  </div>
                  <div className="text-[12px] md:text-[13px] text-gray-400 leading-snug"
                     style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
                  >
                    Within 5 working days · Technical specification & pricing
                    included
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-none md:rounded-none shadow-sm border border-gray-100 p-6 md:p-8">
            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    placeholder="Full name"
                    className="w-full px-4 py-2.5 rounded-none border border-gray-200 bg-gray-50 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all text-gray-900 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company_name"
                    placeholder="Company name"
                    className="w-full px-4 py-2.5 rounded-none border border-gray-200 bg-gray-50 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all text-gray-900 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 rounded-none border border-gray-200 bg-gray-50 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all text-gray-900 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Phone / WhatsApp
                  </label>
                  <div>
                    <PhoneInput
                      country={"in"}
                      value={phone}
                      onChange={setPhone}
                      inputStyle={{
                        width: "100%",
                        height: "42px",
                        borderRadius: "0",
                        border: "1px solid #d1d5db",
                        fontSize: "16px",
                      }}
                      buttonStyle={{
                        borderRadius: "0",
                        border: "1px solid #d1d5db",
                        borderRight: "none",
                        backgroundColor: "#f9fafb",
                      }}
                      dropdownStyle={{
                        width: "280px",
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Country / Location
                </label>
                <input
                  type="text"
                  name="country"
                  required
                  placeholder="Country where the plant will be installed"
                  className="w-full px-4 py-2.5 rounded-none border border-gray-200 bg-gray-50 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all text-gray-900 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={3}
                  placeholder="Turning Weste Stream into Revenue System"
                  className="w-full px-4 py-2.5 rounded-none border border-gray-200 bg-gray-50 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all resize-none text-gray-900 text-sm"
                ></textarea>
              </div>

              <input type="hidden" name="form_type" value="Main Contact Form" />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#B92E28] hover:bg-[#9d2722] text-white font-bold text-[15px] md:text-base py-3 rounded-none transition-all shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/30 flex justify-center items-center gap-2 group mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                     style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
               >
                {isSubmitting ? "Sending..." : "Send Enquiry"}
                {!isSubmitting && (
                  <span className="transform group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                )}
              </button>

              {message && (
                <div
                  className={`text-sm text-center mt-2 font-medium ${message.includes("success") ? "text-green-600" : "text-red-600 italic"}`}
                >
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
