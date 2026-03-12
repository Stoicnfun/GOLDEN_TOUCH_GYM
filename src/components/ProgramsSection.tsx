import { FadeIn } from "@/components/FadeIn";
import { Dumbbell, Zap, User, TrendingDown, TrendingUp, BookOpen } from "lucide-react";

const programs = [
  {
    icon: Dumbbell,
    title: "Weight Training",
    desc: "Build strength and muscle with our fully equipped free weights and machine section.",
  },
  {
    icon: Zap,
    title: "Cardio Training",
    desc: "Treadmills, ellipticals, cycling — everything to boost your cardiovascular fitness.",
  },
  {
    icon: User,
    title: "Personal Training",
    desc: "One-on-one sessions with certified trainers to fast-track your results.",
  },
  {
    icon: TrendingDown,
    title: "Fat Loss Programs",
    desc: "Structured plans combining HIIT, nutrition guidance, and accountability coaching.",
  },
  {
    icon: TrendingUp,
    title: "Muscle Gain Programs",
    desc: "Progressive overload programs with diet plans tailored for hypertrophy.",
  },
  {
    icon: BookOpen,
    title: "Beginner Fitness Plans",
    desc: "Comfortable, guided introduction to gym training for complete beginners.",
  },
];

export const ProgramsSection = () => (
  <section id="programs" className="py-20 md:py-32 bg-surface">
    <div className="container">
      <FadeIn>
        <div className="text-center mb-16">
          <p className="text-primary font-display tracking-[0.2em] uppercase text-sm mb-3">Our Programs</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
            Programs That <span className="text-gradient-gold">Deliver Results</span>
          </h2>
        </div>
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((p, i) => (
          <FadeIn key={p.title} delay={i * 0.1}>
            <div className="bg-background border border-border rounded-lg p-6 md:p-8 hover:border-primary/40 transition-all duration-300 group h-full">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <p.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold uppercase mb-3">{p.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{p.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);
