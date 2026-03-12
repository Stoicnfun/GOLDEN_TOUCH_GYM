import { FadeIn } from "@/components/FadeIn";
import { GYM_CONFIG } from "@/lib/gym-config";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { useState, FormEvent } from "react";
import { toast } from "sonner";

export const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();
    if (!name || !phone) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    // Send via WhatsApp
    const text = `New Enquiry from Website:\nName: ${name}\nPhone: ${phone}\nMessage: ${form.message.trim() || "N/A"}`;
    window.open(
      `https://wa.me/${GYM_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
    toast.success("Redirecting to WhatsApp...");
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-surface">
      <div className="container">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-primary font-display tracking-[0.2em] uppercase text-sm mb-3">Contact Us</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
              Get in <span className="text-gradient-gold">Touch</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info + Map */}
          <FadeIn>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-display font-semibold uppercase text-sm tracking-wide mb-1">Location</h3>
                  <p className="text-foreground/70 text-sm">{GYM_CONFIG.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-display font-semibold uppercase text-sm tracking-wide mb-1">Phone</h3>
                  <a href={`tel:${GYM_CONFIG.phone}`} className="text-foreground/70 text-sm hover:text-primary transition-colors">
                    {GYM_CONFIG.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-display font-semibold uppercase text-sm tracking-wide mb-1">Hours</h3>
                  <p className="text-foreground/70 text-sm">Mon–Fri: {GYM_CONFIG.hours.weekdays}</p>
                  <p className="text-foreground/70 text-sm">Sat–Sun: {GYM_CONFIG.hours.weekends}</p>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden mt-6 aspect-video">
                <iframe
                  src={GYM_CONFIG.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Golden Touch Fitness Club location"
                />
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.15}>
            <form onSubmit={handleSubmit} className="bg-background border border-border rounded-lg p-6 md:p-8 space-y-5">
              <h3 className="font-display text-xl font-semibold uppercase mb-2">Book a Free Trial Workout</h3>
              <p className="text-foreground/60 text-sm mb-4">Fill in your details and we'll get back to you within 24 hours.</p>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  className="w-full bg-surface border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">Phone *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  maxLength={15}
                  className="w-full bg-surface border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  maxLength={500}
                  rows={4}
                  className="w-full bg-surface border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
                  placeholder="What are your fitness goals?"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-gold text-primary-foreground py-3.5 rounded-md font-display font-bold uppercase tracking-wide hover:opacity-90 transition-opacity shadow-gold"
              >
                <Send className="w-4 h-4" />
                Send Enquiry
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
