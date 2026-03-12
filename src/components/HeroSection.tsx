import { FadeIn } from "@/components/FadeIn";
import { GYM_CONFIG } from "@/lib/gym-config";
import heroImg from "@/assets/hero-gym.jpg";

export const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroImg} alt="Golden Touch Fitness Club gym interior" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
    </div>

    <div className="container relative z-10 text-center py-32 md:py-40">
      <FadeIn>
        <p className="font-display text-primary text-sm md:text-base tracking-[0.3em] uppercase mb-4">
          Vadgaon Budruk, Pune
        </p>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.95] mb-6">
          Transform Your Body at{" "}
          <span className="text-gradient-gold">Golden Touch</span>{" "}
          Fitness Club
        </h1>
      </FadeIn>
      <FadeIn delay={0.2}>
        <p className="text-foreground/70 text-base md:text-lg max-w-2xl mx-auto mb-10 font-body">
          Premium strength training, cardio equipment, personal training, and a supportive community — all near Arjun Clinic, Vadgaon Budruk.
        </p>
      </FadeIn>
      <FadeIn delay={0.3}>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#pricing"
            className="bg-gradient-gold text-primary-foreground px-8 py-4 rounded-md font-display font-bold text-lg tracking-wide uppercase hover:opacity-90 transition-opacity shadow-gold"
          >
            Join Now
          </a>
          <a
            href={`https://wa.me/${GYM_CONFIG.whatsapp}?text=${encodeURIComponent("Hi! I'd like to book a free trial workout at Golden Touch Fitness Club.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-primary/50 text-primary px-8 py-4 rounded-md font-display font-bold text-lg tracking-wide uppercase hover:bg-primary/10 transition-colors"
          >
            Book Free Trial
          </a>
        </div>
      </FadeIn>
    </div>
  </section>
);
