import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { AnimatePresence, motion } from "framer-motion";
import { FileText } from "lucide-react";

import FadeUp from "@/animation/fade-up";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function LandingHero() {
  const [scrollY, setScrollY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  let progress = 0;
  const { current: elContainer } = ref;

  if (elContainer) {
    progress = Math.min(1, scrollY / elContainer.clientHeight);
  }

  const handleScroll = () => {
    setScrollY(window.scrollY);
  };

  useEffect(() => {
    document.addEventListener("scroll", handleScroll);

    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.section
      animate={{
        transform: `translateY(${progress * 20}vh)`,
      }}
      transition={{ type: "spring", stiffness: 100 }}
      ref={ref}
      className="pointer-events-none flex max-h-[1000px] min-h-[calc(100vh-200px)] items-center px-6 sm:px-14 md:h-[calc(100vh-200px)] md:min-h-max md:px-20"
    >
      <div className="w-full">
        <div className="mx-auto max-w-7xl">
          <AnimatePresence>
            <FadeUp key="title-main" duration={0.6}>
              <h1 className="bg-accent bg-clip-text py-2 text-5xl font-bold text-transparent sm:text-6xl md:text-7xl xl:text-8xl">
                Seeram Abhiram
              </h1>
              <span className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 md:text-3xl">
                Software, Backend &amp; AI/ML Developer
              </span>
            </FadeUp>
            <FadeUp key="description" duration={0.6} delay={0.2}>
              <div className="mt-8 max-w-3xl text-base font-semibold text-zinc-900 dark:text-zinc-200 sm:text-base md:text-xl">
                B.Tech undergraduate (2027 Batch) at Vignan&apos;s Institute of
                Information Technology, Visakhapatnam, with hands-on internship
                experience in Backend Development and AI–Machine Learning.
                Skilled in{" "}
                <span className="font-semibold text-accent">Python</span>,{" "}
                <span className="font-semibold text-accent">Java</span>,{" "}
                <span className="font-semibold text-accent">SQL</span>,{" "}
                <span className="font-semibold text-accent">RESTful APIs</span>,
                and{" "}
                <span className="font-semibold text-accent">
                  Machine Learning
                </span>
                .
              </div>
            </FadeUp>
            <FadeUp key="cta-buttons" duration={0.6} delay={0.35}>
              <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background shadow-md transition-transform duration-150 hover:scale-[1.03] hover:bg-accent/90 sm:text-base"
                >
                  <FileText className="h-5 w-5" />
                  <span>Resume</span>
                </Link>
                <a
                  href={siteMetadata.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition-all duration-150 hover:scale-[1.03] hover:border-accent hover:text-accent sm:text-base"
                >
                  <LinkedinIcon className="h-5 w-5 text-accent" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={siteMetadata.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-background px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition-all duration-150 hover:scale-[1.03] hover:border-accent hover:text-accent sm:text-base"
                >
                  <GithubIcon className="h-5 w-5 text-accent" />
                  <span>GitHub</span>
                </a>
              </div>
            </FadeUp>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
