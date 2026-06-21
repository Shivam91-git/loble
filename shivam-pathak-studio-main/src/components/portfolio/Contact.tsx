"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "motion/react";
import { Mail, Github, Linkedin, Send, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHead } from "./About";

// TODO: replace REPLACE_ME with your real Formspree form ID (https://formspree.io)
const FORMSPREE_ENDPOINT = "https://formspree.io/f/REPLACE_ME";

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email").max(200),
  subject: z.string().trim().min(3, "Subject is too short").max(120),
  message: z.string().trim().min(10, "Tell me a bit more (10+ chars)").max(2000),
});
type FormVals = z.infer<typeof schema>;

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormVals>({ resolver: zodResolver(schema) });

  const onSubmit = async (vals: FormVals) => {
    setSubmitting(true);
    try {
      if (FORMSPREE_ENDPOINT.includes("REPLACE_ME")) {
        await new Promise((r) => setTimeout(r, 700));
        toast.success("Message captured (demo mode)", {
          description: "Wire up your Formspree ID in src/components/portfolio/Contact.tsx",
        });
        reset();
        return;
      }
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(vals),
      });
      if (!res.ok) throw new Error("Formspree error");
      toast.success("Message sent — I'll reply within 24 hrs.");
      reset();
    } catch {
      toast.error("Couldn't send. Email me directly at " + PROFILE.email);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHead
        eyebrow="Contact"
        title="Let's work together"
        sub="I'm always open to discussing new opportunities, collaborations, and exciting projects."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass space-y-4 rounded-3xl p-6"
        >
          <h3 className="font-display text-xl font-bold">Direct lines</h3>
          <p className="text-sm text-muted-foreground">Prefer something quicker? Reach me here.</p>

          <a href={`mailto:${PROFILE.email}`} className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/60 p-3 transition hover:border-primary/50">
            <Mail className="size-4 text-primary" />
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
              <div className="text-sm font-medium group-hover:text-primary">{PROFILE.email}</div>
            </div>
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/60 p-3 transition hover:border-primary/50">
            <Github className="size-4 text-primary" />
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">GitHub</div>
              <div className="text-sm font-medium group-hover:text-primary">@{PROFILE.githubUser}</div>
            </div>
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/60 p-3 transition hover:border-primary/50">
            <Linkedin className="size-4 text-primary" />
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">LinkedIn</div>
              <div className="text-sm font-medium group-hover:text-primary">shivam-pathak91</div>
            </div>
          </a>

          <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground">
            <MapPin className="size-3.5" /> {PROFILE.location}
            <span className="mx-1">·</span>
            <Clock className="size-3.5" /> {PROFILE.responseTime}
          </div>
        </motion.aside>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit(onSubmit)}
          className="glass space-y-4 rounded-3xl p-6"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" error={errors.name?.message}>
              <Input placeholder="Jane Doe" {...register("name")} />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <Input type="email" placeholder="jane@company.com" {...register("email")} />
            </Field>
          </div>
          <Field label="Subject" error={errors.subject?.message}>
            <Input placeholder="Internship opportunity at …" {...register("subject")} />
          </Field>
          <Field label="Message" error={errors.message?.message}>
            <Textarea rows={5} placeholder="Tell me a little about the project / role…" {...register("message")} />
          </Field>
          <Button type="submit" size="lg" disabled={submitting} className="shadow-glow">
            {submitting ? "Sending…" : <>Send message <Send className="ml-1 size-4" /></>}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
