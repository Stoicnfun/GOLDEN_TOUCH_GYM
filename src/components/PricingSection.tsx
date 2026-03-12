import { FadeIn } from "@/components/FadeIn";
import { GYM_CONFIG } from "@/lib/gym-config";
import { Check, Star } from "lucide-react";

export const PricingSection = () => (
  <section id="pricing" className="py-20 md:py-32 bg-background">
    <div className="container">
      <FadeIn>
        <div className="text-center mb-16">
          <p className="text-primary font-display tracking-[0.2em] uppercase text-sm mb-3">Membership Plans</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
            Invest in Your <span className="text-gradient-gold">Health</span>
          </h2>
        </div>
      </FadeIn>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
        {GYM_CONFIG.plans.map((plan, i) => (
          <FadeIn key={plan.name} delay={i * 0.15}>
            <div
              className={`relative rounded-lg p-6 md:p-8 h-full flex flex-col ${
                plan.popular
                  ? "bg-gradient-gold shadow-gold border-0"
                  : "bg-surface border border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-background text-primary px-4 py-1 rounded-full text-xs font-display font-semibold uppercase tracking-wider">
                  <Star className="w-3 h-3" /> Most Popular
                </div>
              )}
              <h3
                className={`font-display text-lg uppercase tracking-wider mb-1 ${
                  plan.popular ? "text-primary-foreground" : "text-foreground/70"
                }`}
              >
                {plan.name}
              </h3>
              <div className="mb-6">
                <span
                  className={`font-display text-4xl md:text-5xl font-bold ${
                    plan.popular ? "text-primary-foreground" : "text-foreground"
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-sm ml-1 ${
                    plan.popular ? "text-primary-foreground/70" : "text-foreground/50"
                  }`}
                >
                  {plan.period}
                </span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <Check
                      className={`w-4 h-4 flex-shrink-0 ${
                        plan.popular ? "text-primary-foreground" : "text-primary"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-primary-foreground/90" : "text-foreground/70"
                      }`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${GYM_CONFIG.whatsapp}?text=${encodeURIComponent(`Hi! I'm interested in the ${plan.name} membership plan at Golden Touch Fitness Club.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center py-3 rounded-md font-display font-semibold uppercase tracking-wide text-sm transition-colors ${
                  plan.popular
                    ? "bg-background text-primary hover:bg-background/90"
                    : "bg-gradient-gold text-primary-foreground hover:opacity-90"
                }`}
              >
                Enquire Now
              </a>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);
