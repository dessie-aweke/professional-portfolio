"use client";

import { useState } from "react";
import {
  Mail,
  GitBranch,
  Send,
  MapPin,
  Phone,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href =
      `mailto:awekedessie250@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="bg-[#0b1120] px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold text-blue-400">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Let&apos;s Work Together
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Have a project, opportunity or question?
            Feel free to contact me. I would be happy to connect.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">

          {/* Contact information */}
          <div className="space-y-6">

            <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
              <div className="mb-4 flex items-center gap-3">
                <Mail className="text-blue-400" size={24} />
                <h3 className="font-semibold text-white">Email</h3>
              </div>

              <a
                href="mailto:awekedessie250@gmail.com"
                className="text-gray-400 transition hover:text-blue-400"
              >
                awekedessie250@gmail.com
              </a>
            </div>

            <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
              <div className="mb-4 flex items-center gap-3">
                <Phone className="text-blue-400" size={24} />
                <h3 className="font-semibold text-white">Phone</h3>
              </div>

              <a
                href="tel:+251923916204"
                className="text-gray-400 transition hover:text-blue-400"
              >
                +251 923 916 204
              </a>
            </div>

            <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
              <div className="mb-4 flex items-center gap-3">
                <MapPin className="text-blue-400" size={24} />
                <h3 className="font-semibold text-white">Location</h3>
              </div>

              <p className="text-gray-400">
                Addis Ababa, Ethiopia
              </p>
            </div>

            {/* Social links */}
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/dessie-aweke"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-gray-700 p-3 text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
              >
                <span className="flex h-[22px] w-[22px] items-center justify-center text-xs font-bold">
                  in
                </span>
              </a>

              <a
                href="https://github.com/dessie-aweke"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-gray-700 p-3 text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
              >
                <GitBranch size={22} />
              </a>
            </div>

          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-gray-800 bg-[#111827] p-6"
          >
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-gray-700 bg-[#0b1120] px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-700 bg-[#0b1120] px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                className="w-full rounded-lg border border-gray-700 bg-[#0b1120] px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Message
              </label>

              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full resize-none rounded-lg border border-gray-700 bg-[#0b1120] px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Send Message
              <Send size={18} />
            </button>

            <p className="text-xs text-gray-500">
              Submitting opens your default email application with your
              message prepared. It does not send the email automatically.
            </p>
          </form>

        </div>
      </div>
    </section>
  );
}