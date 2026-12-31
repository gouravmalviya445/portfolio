"use client";

import { useRef, useState } from "react";
import { Easing, motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { SubmitHandler, useForm } from "react-hook-form";
import { easeOutExpo } from "@/lib/motion";

interface FormInputs {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: {
      errors: { name, email, message, subject },
      isSubmitting,
    },
    reset,
  } = useForm<FormInputs>({
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    setStatusMessage(null);
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("message", data.message);
      formData.append("subject", data.subject);
      formData.append(
        "access_key",
        process.env.NEXT_PUBLIC_FORM_ACCESS_KEY ?? ""
      );
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const jsonData = await response.json();
      if (jsonData.success) {
        setStatusMessage({
          type: "success",
          text: "Message sent. I will get back to you soon.",
        });
        reset();
      } else {
        setStatusMessage({
          type: "error",
          text: "Could not send message. Please email developergourav99@gmail.com directly.",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending. Please email developergourav99@gmail.com directly.",
      });
    }
  };

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: "developergourav99@gmail.com",
      href: "mailto:developergourav99@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9302024030",
      href: "tel:9302024030",
    },
    { icon: MapPin, label: "Location", value: "India", href: null },
  ];

  const inputClasses =
    "w-full px-4 py-3 bg-whiteSec border border-borderClr text-primary rounded-xs focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-colors placeholder:text-muted/60 text-sm";

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-whiteSec border-t border-borderClr"
      ref={sectionRef}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: easeOutExpo as unknown as Easing[] }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary tracking-tight leading-[1.08]">
              Get in touch
            </h2>
            <p className="text-secondary max-w-sm mt-5 mb-10 text-base leading-relaxed">
              Open for full-time backend and full-stack engineering roles or
              focused technical collaborations.
            </p>

            <div className="space-y-6 max-w-sm">
              {contactItems.map((item) => (
                <div key={item.label} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xs border border-borderClr bg-bg flex items-center justify-center text-accent flex-shrink-0">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-muted">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-base font-medium text-primary hover:text-accent transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-base font-medium text-primary">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.75,
              delay: 0.12,
              ease: easeOutExpo as unknown as Easing[],
            }}
          >
            <div className="bg-bg border border-borderClr p-7 md:p-10 rounded-xs">
              <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-secondary mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      {...register("name", { required: "Name is required." })}
                      className={inputClasses}
                    />
                    {name?.message && (
                      <p className="text-xs text-accent mt-1.5">{name.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-secondary mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      {...register("email", {
                        required: "Email is required.",
                        pattern: {
                          value:
                            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                          message: "Enter a valid email address.",
                        },
                      })}
                      className={inputClasses}
                    />
                    {email?.message && (
                      <p className="text-xs text-accent mt-1.5">
                        {email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-secondary mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Role or project inquiry"
                    {...register("subject", {
                      required: "Subject is required.",
                    })}
                    className={inputClasses}
                  />
                  {subject?.message && (
                    <p className="text-xs text-accent mt-1.5">
                      {subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-secondary mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Share a quick note about the role or project."
                    {...register("message", {
                      required: "Message is required.",
                    })}
                    className={`${inputClasses} resize-none`}
                  />
                  {message?.message && (
                    <p className="text-xs text-accent mt-1.5">
                      {message.message}
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className={`flex items-center gap-2 text-xs px-3.5 py-2.5 rounded-xs border ${
                      statusMessage.type === "success"
                        ? "border-accent/40 bg-accent/10 text-primary"
                        : "border-primary/20 bg-whiteSec text-secondary"
                    }`}
                  >
                    {statusMessage.type === "success" && (
                      <CheckCircle2 size={14} className="text-accent" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accentHover text-whiteSec py-3.5 rounded-xs text-sm font-medium transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                  {!isSubmitting && <Send size={15} />}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
