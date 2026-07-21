export type PortfolioContent = {
  profile: {
    name: string;
    heroTitle: string;
    headline: string;
    bio: string;
    location: string;
    email: string;
    profileImageUrl: string;
  };
  skills: string[];
  projects: Array<{
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    techStack: string[];
    url: string;
    category: string;
    period: string;
    fullDescription: string;
    features: string[];
    githubUrl: string;
    demoUrl: string;
  }>;
  stats: Array<{ id: string; label: string; value: string }>;
  expertise: Array<{
    id: string;
    title: string;
    description: string;
    icon: "code" | "layout" | "system";
  }>;
  journey: Array<{
    id: string;
    period: string;
    title: string;
    organization: string;
    description: string;
    highlights: string[];
    type: "work" | "education" | "creative";
  }>;
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    twitter: string;
    whatsapp: string;
  };
  resumeUrl: string;
  theme: { accent: "indigo" | "pink" | "lime" };
};
