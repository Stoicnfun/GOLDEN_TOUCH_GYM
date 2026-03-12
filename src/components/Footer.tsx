import { GYM_CONFIG } from "@/lib/gym-config";
import { Instagram, Facebook, MapPin } from "lucide-react";

export const Footer = () => (
  <footer className="bg-background border-t border-border py-12">
    <div className="container">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <div>
          <h3 className="font-display text-xl font-bold tracking-wider text-gradient-gold mb-3">GOLDEN TOUCH</h3>
          <p className="text-foreground/50 text-sm leading-relaxed">
            Premium fitness facility in Vadgaon Budruk, Pune. Your transformation starts here.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold uppercase text-sm tracking-wide mb-3">Quick Links</h4>
          <ul className="space-y-2">
            {["About", "Programs", "Pricing", "Gallery", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="text-foreground/50 text-sm hover:text-primary transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold uppercase text-sm tracking-wide mb-3">Contact</h4>
          <div className="space-y-2 text-foreground/50 text-sm">
            <p className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />{GYM_CONFIG.address}</p>
            <p>Phone: <a href={`tel:${GYM_CONFIG.phone}`} className="hover:text-primary transition-colors">{GYM_CONFIG.phone}</a></p>
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold uppercase text-sm tracking-wide mb-3">Follow Us</h4>
          <div className="flex gap-3">
            <a href={GYM_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-foreground/50 hover:text-primary hover:bg-primary/10 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={GYM_CONFIG.social.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-foreground/50 hover:text-primary hover:bg-primary/10 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border pt-6 text-center text-foreground/30 text-xs">
        © {new Date().getFullYear()} {GYM_CONFIG.name}. All rights reserved.
      </div>
    </div>
  </footer>
);
