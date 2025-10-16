"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    // Simulate API call - replace with your actual newsletter service
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // For demo purposes, assume success
    setStatus("success");
    setEmail("");
    
    // Reset after 3 seconds
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <Reveal>
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Join the Trend</h2>
          <p className="mt-2 text-foreground/70">Get the latest drops, exclusive offers, and style tips delivered to your inbox.</p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            disabled={status === "loading"}
            className="flex-1 px-4 py-3 rounded-md border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/5 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-[#ff0054] focus:border-transparent transition"
          />
          <button
            type="submit"
            disabled={status === "loading" || !email}
            className="px-6 py-3 rounded-md bg-[#ff0054] text-white font-medium hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {status === "loading" ? "Joining..." : status === "success" ? "Joined!" : "Subscribe"}
          </button>
        </form>
      </Reveal>

      {status === "success" && (
        <Reveal>
          <p className="mt-4 text-center text-green-500">Welcome to the trend! Check your email for confirmation.</p>
        </Reveal>
      )}
    </section>
  );
}