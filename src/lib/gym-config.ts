// Central config for easy editing of business details
export const GYM_CONFIG = {
  name: "Golden Touch Fitness Club",
  tagline: "Transform Your Body, Transform Your Life",
  phone: "+919876543210",
  whatsapp: "919876543210",
  email: "info@goldentouchfitness.com",
  address: "Near Arjun Clinic, Vadgaon Budruk, Pune, Maharashtra, India",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.576!2d73.8167!3d18.4789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDI4JzQ0LjAiTiA3M8KwNDknMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000",
  hours: {
    weekdays: "5:30 AM – 10:00 PM",
    weekends: "6:00 AM – 8:00 PM",
  },
  social: {
    instagram: "https://instagram.com/goldentouchfitness",
    facebook: "https://facebook.com/goldentouchfitness",
  },
  plans: [
    {
      name: "Monthly",
      price: "₹1,500",
      period: "/month",
      features: ["Full Gym Access", "Cardio Zone", "Locker Room", "Free Wi-Fi"],
      popular: false,
    },
    {
      name: "Quarterly",
      price: "₹3,500",
      period: "/3 months",
      features: ["Full Gym Access", "Cardio Zone", "1 Personal Training Session", "Locker Room", "Diet Consultation", "Free Wi-Fi"],
      popular: true,
    },
    {
      name: "Yearly",
      price: "₹10,000",
      period: "/year",
      features: ["Full Gym Access", "Cardio Zone", "4 Personal Training Sessions", "Locker Room", "Monthly Diet Plan", "Free Wi-Fi", "Guest Pass (2/month)"],
      popular: false,
    },
  ],
};
