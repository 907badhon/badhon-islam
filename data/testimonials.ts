export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Badhon translates complex Figma prototypes into crisp, responsive Next.js components faster than anyone I've worked with. Our Core Web Vitals jumped into the green within the first sprint.",
    author: "Tariqul Hasan",
    role: "Engineering Lead",
    company: "BoomDevs",
    metric: "98 Lighthouse Score",
  },
  {
    id: "t2",
    quote:
      "Badhon has a rare eye for motion and UI detail. He took our rough wireframes and shipped a responsive, Firebase-backed client portal ahead of schedule with zero regressions.",
    author: "Nadia Rahman",
    role: "Product Manager",
    company: "FinEdge Digital",
    metric: "34% Faster Delivery",
  },
  {
    id: "t3",
    quote:
      "From custom WordPress theme conversion to Vercel deployment, Badhon communicated clearly, hit every milestone, and left behind a codebase our team genuinely enjoys maintaining.",
    author: "Daniel Mercer",
    role: "Creative Director",
    company: "Northlight Studio",
    metric: "2x Faster Load Time",
  },
];
