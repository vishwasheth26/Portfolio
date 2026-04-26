import React, { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { Mail, Github, Linkedin, Twitter, Loader2, Check } from "lucide-react";
import { useSubmitContactMessage } from "@workspace/api-client-react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = { name: "", email: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState): FieldErrors {
  const errs: FieldErrors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();

  if (!name) errs.name = "Please enter your name.";
  else if (name.length > 120) errs.name = "Name is too long (max 120).";

  if (!email) errs.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email)) errs.email = "Please enter a valid email.";
  else if (email.length > 200) errs.email = "Email is too long (max 200).";

  if (!message) errs.message = "Please write a message.";
  else if (message.length > 4000)
    errs.message = "Message is too long (max 4000).";

  return errs;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);

  const { mutateAsync, isPending, error, reset } = useSubmitContactMessage();

  const onChange = (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (fieldErrors[key]) {
        setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
      }
      if (submittedAt) setSubmittedAt(null);
      if (error) reset();
    };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    try {
      const result = await mutateAsync({
        data: {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        },
      });
      setSubmittedAt(result.receivedAt);
      setForm(INITIAL_STATE);
    } catch {
      // error is exposed via the hook's `error` state
    }
  };

  const inputClasses =
    "w-full bg-transparent border-b border-border focus:border-primary outline-none py-3 px-0 text-base font-light placeholder:text-muted-foreground/60 transition-colors";

  return (
    <section id="contact" className="py-32 bg-muted/30">
      <div className="container px-6 mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight mb-6">
              Let's build something remarkable together.
            </h2>
            <p className="text-lg text-muted-foreground font-light mb-10">
              I'm currently open to new opportunities and collaborations.
              Drop a note and I'll get back to you.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-3 text-sm font-mono uppercase tracking-wider text-primary hover-elevate px-2 py-1 -mx-2 rounded"
              data-testid="link-email"
            >
              <Mail size={16} />
              {profile.email}
            </a>

            <div className="flex items-center gap-3 mt-10">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 flex items-center justify-center border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                data-testid="link-github"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 flex items-center justify-center border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={profile.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-11 h-11 flex items-center justify-center border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                data-testid="link-twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-3 flex flex-col gap-8"
            onSubmit={onSubmit}
            noValidate
            data-testid="form-contact"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={onChange("name")}
                placeholder="Your name"
                className={inputClasses}
                disabled={isPending}
                data-testid="input-name"
              />
              {fieldErrors.name && (
                <p
                  className="mt-2 text-xs text-destructive"
                  data-testid="error-name"
                >
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={onChange("email")}
                placeholder="you@domain.com"
                className={inputClasses}
                disabled={isPending}
                data-testid="input-email"
              />
              {fieldErrors.email && (
                <p
                  className="mt-2 text-xs text-destructive"
                  data-testid="error-email"
                >
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={onChange("message")}
                placeholder="Tell me a little about what you're working on."
                className={`${inputClasses} resize-none`}
                disabled={isPending}
                data-testid="input-message"
              />
              {fieldErrors.message && (
                <p
                  className="mt-2 text-xs text-destructive"
                  data-testid="error-message"
                >
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                data-testid="button-submit"
              >
                {isPending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending
                  </>
                ) : submittedAt ? (
                  <>
                    <Check size={16} />
                    Sent
                  </>
                ) : (
                  <>
                    <Mail size={16} />
                    Send Message
                  </>
                )}
              </button>

              {submittedAt && (
                <p
                  className="text-sm text-muted-foreground"
                  data-testid="text-success"
                >
                  Thanks — I'll be in touch soon.
                </p>
              )}

              {error && !submittedAt && (
                <p
                  className="text-sm text-destructive"
                  data-testid="text-error"
                >
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
