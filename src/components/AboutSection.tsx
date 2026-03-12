import { FadeIn } from "@/components/FadeIn";
import { Dumbbell, Heart, Users, Target } from "lucide-react";
import gymTraining from "@/assets/gym-training.jpg";

const highlights = [
  { icon: Dumbbell, label: "Modern Equipment" },
  { icon: Heart, label: "Expert Trainers" },
  { icon: Users, label: "Supportive Community" },
  { icon: Target, label: "Goal-Oriented Programs" },
];

export const AboutSection = () => (
  <section id="about" className="py-20 md:py-32 bg-background">
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <FadeIn>
          <div className="relative">
            <img
              src={gymTraining}
              alt="Personal training at Golden Touch Fitness Club"
              className="rounded-lg w-full object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-primary rounded-lg hidden md:block" />
          </div>
        </FadeIn>

        <div>
          <FadeIn>
            <p className="text-primary font-display tracking-[0.2em] uppercase text-sm mb-3">About Us</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase mb-6">
              More Than a Gym — A <span className="text-gradient-gold">Fitness Family</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-foreground/70 leading-relaxed mb-6">
              At Golden Touch Fitness Club, we believe everyone deserves access to premium fitness facilities. Located near Arjun Clinic in Vadgaon Budruk, Pune, we've built a space where beginners and experienced lifters alike can push their limits and achieve incredible results.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-8">
              Our mission is simple: provide world-class equipment, expert guidance, and an encouraging environment that makes every workout count. Whether you're looking to lose weight, build muscle, or improve overall health, we've got you covered.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h) => (
                <div key={h.label} className="flex items-center gap-3 bg-surface p-4 rounded-lg">
                  <h.icon className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground/90">{h.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  </section>
);
