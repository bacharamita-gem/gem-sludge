"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useRouter } from "next/navigation";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function HeroSection() {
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
      title: data.form_type || "Hero Contact Form",
      time: new Date().toLocaleString(),
      message: `
Form Type: ${data.form_type || "Hero Contact Form"}
Name: ${data.user_name}
Email: ${data.user_email}
Phone: +${phone}
Message: ${data.user_message || "N/A"}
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
    <section className="relative w-full py-4 md:py-16 px-4 md:px-4 border-t border-gray-200 overflow-hidden">
      {/* Animated Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-zoom-in-out"
        style={{ backgroundImage: "url('/hero/DRYSLUDGE.png')" }}
      ></div>

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/100 to-black/00"></div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        {/* Left Column */}
        <div className="hero-left flex-1 flex flex-col gap-6 text-center md:text-left pt-12 md:pt-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
        style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
          <div className="hero-eyebrow flex items-center justify-center md:justify-start gap-3 text-white text-sm font-semibold uppercase tracking-widest">
            <div className="hero-eyebrow-line hidden md:block w-12 h-0.5 bg-red-600"></div>
            <span>Industrial, Biomass &amp; Municipal Sludge Drying</span>
          </div>
          <div className="hero-tag font-medium text-gray-50">
            
          </div>
          <h1 className="hero-headline text-3xl md:text-5xl font-bold text-gray-50 leading-tight">
            <span className="block">Wealth</span>
            <span className="text-red-600 italic block">from Waste.</span>
            <span className="text-white-600 font-bold">Guaranteed.</span>
          </h1>

          <div className="hero-actions flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <a
              href="#contact"
              className="btn-primary bg-red-600 text-white px-8 py-4 rounded-none font-bold text-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl text-center"
            >
              Book a Discovery Call
            </a>
            <a
              href="#cases"
              className="btn-ghost bg-white border border-gray-900 text-gray-900 px-8 py-4 rounded-none font-bold text-lg hover:bg-white transition-colors shadow-md flex items-center justify-center gap-2 backdrop-blur-sm group"
            >
              <span>See Case Studies</span>
              <svg
                className="w-5 h-5 transform group-hover:translate-y-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 flex justify-end items-end w-full ">
          <div className="bg-white/90 opacity-90 p-6 md:p-8 rounded-none shadow-xl border border-gray-100 w-full md:max-w-[50%]">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 text-center md:text-left">
              Contact Us
            </h2>
            <form
              ref={form}
              onSubmit={sendEmail}
              className="flex flex-col gap-3"
            >
              <div>
                <input
                  type="text"
                  name="user_name"
                  placeholder="Name"
                  required
                  className="w-full px-3 py-2 rounded-none border-2 border-gray-400 focus:border-red-600  outline-none"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="user_email"
                  placeholder="Email"
                  required
                  className="w-full px-3 py-2 rounded-none border-2 border-gray-400 focus:border-red-600  outline-none"
                />
              </div>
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
              <div>
                <textarea
                  name="user_message"
                  placeholder="Message"
                  rows={2}
                  className="w-full px-3 py-2 rounded-none border-2 border-gray-400 focus:border-red-600  outline-none"
                ></textarea>
              </div>
              <input type="hidden" name="form_type" value="Hero Contact Form" />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1 bg-gray-900 text-white font-bold py-3 rounded-none hover:bg-gray-800 transition-colors shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed text-sm"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              {message && (
                <div
                  className={`text-sm text-center mt-1 ${message.includes("success") ? "text-green-600" : "text-red-600 italic"}`}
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
