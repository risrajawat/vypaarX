export interface TeamMember {
  id: string;
  name: string;
  role: string;
  roleTitle: string;
  bio: string;
  imagePath: string;
  initials: string;
  linkedinUrl?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "sreyam-kashyap",
    name: "Sreyam Kashyap",
    role: "CEO",
    roleTitle: "Chief Executive Officer",
    bio: "Leads overall company vision, strategic direction, and partnerships to help local businesses transition into discoverable digital brands.",
    imagePath: "/images/team/sreyam-kashyap.jpg",
    initials: "SK",
  },
  {
    id: "rishabh-singh",
    name: "Rishabh Singh",
    role: "CTO",
    roleTitle: "Chief Technology Officer",
    bio: "Oversees platform architecture, engineering execution, and technical reliability across the VyparX growth operating system.",
    imagePath: "/images/team/rishabh-singh.jpg",
    initials: "RS",
  },
  {
    id: "aman-mishra",
    name: "Aman Mishra",
    role: "COO",
    roleTitle: "Chief Operating Officer",
    bio: "Directs day-to-day operations, client onboarding workflows, and structured project delivery across business engagements.",
    imagePath: "/images/team/aman-mishra.jpg",
    initials: "AM",
  },
  {
    id: "vaibhav-gupta",
    name: "Vaibhav Gupta",
    role: "CMO",
    roleTitle: "Chief Marketing Officer",
    bio: "Shapes brand positioning, market outreach, and digital discovery strategies tailored for growing local enterprises.",
    imagePath: "/images/team/vaibhav-gupta.jpg",
    initials: "VG",
  },
  {
    id: "nishant",
    name: "Nishant",
    role: "CFO",
    roleTitle: "Chief Financial Officer",
    bio: "Manages financial planning, pricing governance, and sustainable resource allocation as the platform scales.",
    imagePath: "/images/team/nishant.jpg",
    initials: "N",
  },
];
