'use client';
import Section from "./Section";
import Card from "./Card";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import ReCaptchaV3, { executeCaptcha } from "./ReCaptchaV3";
import { useState } from "react";
import { useI18n } from "./I18nProvider";

export default function ContactForm() { const dict = useI18n<any>(); const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string | undefined;
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (siteKey) {
      try { (data as any).captchaToken = await executeCaptcha(siteKey, 'contact'); } catch (e) { console.warn('captcha error', e); }
    }
    try {
      setStatus("loading");
      const resp = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!resp.ok) throw new Error("Request failed");
      setStatus("ok");
      form.reset();
    } catch (e) {
      setStatus("error");
    }
  }

  return (
    <Section id="contact">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-white md:text-3xl">{dict.contact.title}</h2>
          <p className="mt-3 text-slate-300">
            Une idée, un projet, une collaboration ? {dict.contact.subtitle}
          </p>
          <div className="mt-6 space-y-3 text-slate-300">
            <div className="flex items-center gap-2"><Mail size={18} className="text-slate-400"/> <a className="hover:underline" href="mailto:matar2822@gmail.com">matar2822@gmail.com</a></div>
            <div className="flex items-center gap-2"><Github size={18} className="text-slate-400"/> <a className="hover:underline" href="https://github.com/your-username" target="_blank">github.com/your-username</a></div>
            <div className="flex items-center gap-2"><Linkedin size={18} className="text-slate-400"/> <a className="hover:underline" href="https://www.linkedin.com/in/your-username" target="_blank">LinkedIn</a></div>
          </div>
        </div>
        <Card>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-300">{dict.contact.name}</label>
              <input name="name" required placeholder="Votre nom" className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-slate-200 outline-none ring-indigo-600/30 focus:ring"/>
            </div>
            <div>
              <label className="block text-sm text-slate-300">{dict.contact.email}</label>
              <input type="email" name="email" required placeholder="votre@email.com" className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-slate-200 outline-none ring-indigo-600/30 focus:ring"/>
            </div>
            <div>
              <label className="block text-sm text-slate-300">{dict.contact.message}</label>
              <textarea name="message" required rows={5} placeholder="Bonjour Matar, je souhaite..." className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-slate-200 outline-none ring-indigo-600/30 focus:ring"></textarea>
            </div>
            <button disabled={status === "loading"} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
              <Send size={16}/> {status === "loading" ? dict.contact.sending : dict.contact.send}
            </button>
            {status === "ok" && <p className="text-sm text-emerald-300">{dict.contact.ok}</p>}
            {status === "error" && <p className="text-sm text-rose-300">{dict.contact.error}</p>}
          </form>
        </Card>
      </div>
    {siteKey ? <ReCaptchaV3 siteKey={siteKey} /> : null}
    </Section>
  );
}
