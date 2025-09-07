"use client";

import { motion } from "framer-motion";
import { useMobile } from "@/hooks/use-mobile";

const experiences = [
  /*{
    title: "Software Engineering Intern",
    company: "Microsoft",
    period: "May 2026 - Upcoming",
    description: "Selected for the Summer 2026 internship with the Microsoft Core team. Will be contributing to high-impact system design and collaborating with senior software engineers to deliver scalable solutions.",
  },*/
  {
    title: "Co-Founder : Marketing & Event Operations",
    company: "ThinkThrough Event Management",
    period: "October 2024-Present",
    description:
      "Orchestrated fundraising efforts securing ₹10 Lac+ from brands across 8 college festivals. Directed 10+ artist bookings and production logistics for campus-wide events, ensuring cost-effective execution. Conceptualized 50+ brand activation campaigns and managed end-to-end outreach for 2 partner brands, driving long-term collaborations.",
  },
  {
    title: "Business Development Intern",
    company: "The Education Tree",
    period: "June 2025 - August 2025",
    description:
      "Initiated strategic outreach to CSR heads and corporates, generating 100+ high-potential brand leads via cold outreach and social prospecting. Expanded TET's partner network by curating a 2500+ business database across Delhi, Haryana, UP, and Bangalore, boosting UGC-driven collaborations.",
  },
  {
    title: "Community Engagement & Campus Activations",
    company: "Multiple Brand Collaborations",
    period: "2023 - 2025",
    description:
      "Executed large-scale campus activations and engagement programs for brands including TVS, Goibibo, Viberse, and Naukri and so on. Drove student participation through innovative campaigns, brand awareness strategies, and on-ground promotions, strengthening brand presence within the youth community.",
  },
  {
    title: "Lead Creative & Project Manager",
    company: "15FORTEEN",
    period: "November 2023 -June 2024",
    description:
      "Spearheaded design and development of a responsive learning platform using ReactJS and Tailwind, improving 5000+ user experience. Managed a 15-member cross-functional team, ensuring timely project delivery. Edited high-impact video content, boosting viewer engagement by 30%, and designed 500+ creatives including thumbnails, social media posts, and banners.",
  },
];

export function Timeline() {
  const isMobile = useMobile();

  return (
    <div
      className={`space-y-12 relative ${
        !isMobile
          ? "before:absolute before:inset-0 before:left-1/2 before:ml-0 before:-translate-x-px before:border-l-2 before:border-zinc-700 before:h-full before:z-0"
          : ""
      }`}
    >
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`relative z-10 flex items-center ${
            index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
          }`}
        >
          <motion.div
            className={`w-full md:w-1/2 ${
              index % 2 === 0 ? "md:pl-10" : "md:pr-10"
            }`}
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 p-6 transition-all duration-300 hover:border-purple-500/50">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl blur opacity-25 hover:opacity-100 transition duration-1000 hover:duration-200"></div>

              <div className="relative">
                <h3 className="text-xl font-bold">{experience.title}</h3>
                <div className="text-zinc-400 mb-4">
                  {experience.company} | {experience.period}
                </div>
                <p className="text-zinc-300">{experience.description}</p>
              </div>
            </div>
          </motion.div>

          {!isMobile && (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
              <motion.div
                className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 z-10 flex items-center justify-center"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 rounded-full bg-white"></div>
              </motion.div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
