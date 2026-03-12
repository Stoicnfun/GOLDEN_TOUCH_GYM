import { FadeIn } from "@/components/FadeIn";
import gymCardio from "@/assets/gym-cardio.jpg";
import gymWeights from "@/assets/gym-weights.jpg";
import gymGroup from "@/assets/gym-group.jpg";
import gymStretch from "@/assets/gym-stretch.jpg";
import gymTraining from "@/assets/gym-training.jpg";
import heroGym from "@/assets/hero-gym.jpg";

const images = [
  { src: gymWeights, alt: "Weight training area at Golden Touch Fitness" },
  { src: gymCardio, alt: "Cardio zone with treadmills" },
  { src: gymGroup, alt: "Group fitness class" },
  { src: gymStretch, alt: "Yoga and stretching area" },
  { src: gymTraining, alt: "Personal training session" },
  { src: heroGym, alt: "Full gym interior view" },
];

export const GallerySection = () => (
  <section id="gallery" className="py-20 md:py-32 bg-surface">
    <div className="container">
      <FadeIn>
        <div className="text-center mb-16">
          <p className="text-primary font-display tracking-[0.2em] uppercase text-sm mb-3">Gallery</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
            Take a <span className="text-gradient-gold">Look Inside</span>
          </h2>
        </div>
      </FadeIn>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((img, i) => (
          <FadeIn key={i} delay={i * 0.08}>
            <div className="overflow-hidden rounded-lg group aspect-[4/3]">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);
