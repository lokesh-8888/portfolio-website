"use client";

import React, { useState, FormEvent } from "react";
import { contactDetails } from "@/lib/portfolio-data";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Toast notifications state
  const [toast, setToast] = useState<{
    show: boolean;
    type: "success" | "error";
    message: string;
  }>({
    show: false,
    type: "success",
    message: "",
  });

  // Handle inputs
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Copy Email to clipboard
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("error", "Failed to copy email address.");
    }
  };

  // Toast helper
  const showToast = (type: "success" | "error", message: string) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 5000);
  };

  // Form submit handler
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast("error", "Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Retrieve EmailJS configuration from environment variables
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    // Missing or placeholder configuration
    const isMockMode =
      !serviceId || serviceId === "your_service_id_here" ||
      !templateId || templateId === "your_template_id_here" ||
      !publicKey || publicKey === "your_public_key_here";

    if (isMockMode) {
      setIsSubmitting(false);
      showToast("error", `The form is not set up yet. Email ${contactDetails.email} instead.`);
      return;
    }

    try {
      // Call EmailJS REST API
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject || `Portfolio Contact from ${form.name}`,
            message: form.message,
          },
        }),
      });

      if (response.ok) {
        setForm({ name: "", email: "", subject: "", message: "" });
        showToast("success", "Message sent.");
      } else {
        const errorText = await response.text();
        console.error("EmailJS Error Response:", errorText);
        
        let displayError = response.statusText;
        if (errorText.includes("Invalid grant") || errorText.includes("reconnect your Gmail")) {
          displayError = "Email service needs reconnection. Please log into your EmailJS dashboard and reconnect your Gmail account.";
        } else if (errorText) {
          displayError = errorText;
        }
        
        showToast("error", `Failed to send message: ${displayError}`);
      }
    } catch (error) {
      console.error("Connection error sending email:", error);
      showToast("error", "Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = (name: keyof typeof form, label: string, type = "text", required = true) => (
    <label>
      {label}
      <input name={name} type={type} required={required} value={form[name]} onChange={handleChange} />
    </label>
  );

  return (
    <section id="contact" className="contact">
      <div>
        <h2>Contact</h2>
        <p>Write about a role, a project or the research.</p>
        <p className="mail">{contactDetails.email}</p>
        <p className="links">
          <button type="button" onClick={handleCopyEmail}>{copied ? "Copied" : "Copy email"}</button>
          <a href={contactDetails.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={contactDetails.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
        </p>
      </div>
      <form onSubmit={handleSubmit}>
        {field("name", "Name")}
        {field("email", "Email", "email")}
        {field("subject", "Subject (optional)", "text", false)}
        <label>
          Message
          <textarea name="message" rows={5} required value={form.message} onChange={handleChange} />
        </label>
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending" : "Send message"}</button>
        <p role="status" className={`status ${toast.type}`}>{toast.show ? toast.message : ""}</p>
      </form>
    </section>
  );
}
