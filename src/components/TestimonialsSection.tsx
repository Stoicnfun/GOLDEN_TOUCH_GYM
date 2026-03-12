import { FadeIn } from "@/components/FadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Patil",
    text: "Best gym in Vadgaon Budruk! The trainers are knowledgeable and the equipment is top-notch. Lost 12 kg in 4 months.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    text: "As a beginner, I was nervous about joining a gym. The staff at Golden Touch made me feel welcome from day one. Highly recommend!",
    rating: 5,
  },
  {
    name: "Amit Deshmukh",
    text: "The personal training sessions are worth every rupee. My trainer designed a perfect program for my muscle gain goals.",
    rating: 5,
  },
  {
    name: "Sneha Kulkarni",
    text: "Clean, well-maintained, and great atmosphere. The community here keeps me motivated to show up every day.",
    rating: 5,
  },
];

export const TestimonialsSection = () => (
  <section id="testimonials" className="py-20 md:py-32 bg-background">
    <div className="container">
      <FadeIn>
        <div className="text-center mb-16">
          <p className="text-primary font-display tracking-[0.2em] uppercase text-sm mb-3">Testimonials</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
            What Our <span className="text-gradient-gold">Members Say</span>
          </h2>
        </div>
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1}>
            <div className="bg-surface border border-border rounded-lg p-6 h-full flex flex-col">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed mb-6 flex-1">"{t.text}"</p>
              <p className="font-display font-semibold text-sm uppercase tracking-wide">{t.name}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);
