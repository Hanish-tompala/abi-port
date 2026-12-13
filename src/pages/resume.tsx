import { NextSeo } from "next-seo";
import { Mail, MapPin, Phone, Printer } from "lucide-react";

import FadeUp from "@/animation/fade-up";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteMetadata } from "@/data/siteMetaData.mjs";

const INTERNSHIPS = [
  {
    role: "AI–Machine Learning Intern",
    organization:
      "Council for Skills and Competencies (CSC India) — APSCHE Student Internship Initiative",
    period: "May 2026 – June 2026",
    credentialId: "ID: CSCIndia-CMVAC60U",
    bullets: [
      "Completed structured training and practical assignments in Artificial Intelligence and Machine Learning workflows under the APSCHE Student Internship Initiative.",
      "Practiced data preprocessing, exploratory data analysis, and model evaluation using Python-based machine learning libraries.",
      "Applied supervised and unsupervised learning concepts to build and test predictive models on sample datasets.",
    ],
  },
  {
    role: "Backend Developer Intern",
    organization: "GWING Software Technologies Pvt. Ltd. (Remote)",
    period: "June 2025 – July 2025",
    credentialId: "ID: GWING756409",
    bullets: [
      "Contributed to remote backend development tasks, supporting server-side logic, API integration, and database operations.",
      "Collaborated with the engineering team to debug issues, maintain clean code structure, and meet project delivery timelines.",
      "Gained practical exposure to software development lifecycles, version control workflows, and remote team communication.",
    ],
  },
];

const TECHNICAL_SKILLS = [
  {
    category: "Programming Languages",
    items: "Python, Java, C, SQL",
  },
  {
    category: "Backend & Web",
    items:
      "RESTful APIs, Server-Side Development, HTML, CSS, Database Management (MySQL)",
  },
  {
    category: "AI & Machine Learning",
    items:
      "Machine Learning Fundamentals, Data Preprocessing, NumPy, Pandas, Scikit-learn",
  },
  {
    category: "Tools & Platforms",
    items: "Git, GitHub, VS Code, Jupyter Notebook, Postman",
  },
  {
    category: "Core Competencies",
    items:
      "Problem Solving, Data Structures & Algorithms, Team Collaboration, Adaptability",
  },
];

const CERTIFICATIONS = [
  {
    title: "Internship Program in AI–Machine Learning",
    issuer: "Council for Skills and Competencies (CSC India) / APSCHE",
    details: "ID: CSCIndia-CMVAC60U (Jun 2026)",
  },
  {
    title: "Backend Developer Internship Certificate",
    issuer: "GWING Software Technologies Pvt. Ltd.",
    details: "ID: GWING756409 (Jul 2025)",
  },
];

export default function Resume() {
  return (
    <>
      <NextSeo
        title="Resume | Seeram Abhiram"
        description="Resume of Seeram Abhiram — B.Tech Undergraduate (2027 Batch) at Vignan's Institute of Information Technology, Visakhapatnam. Software, Backend & AI/ML Internship Candidate."
        canonical={`${siteMetadata.siteUrl}/resume`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/resume`,
          title: "Resume - Seeram Abhiram",
          description:
            "View the resume of Seeram Abhiram, B.Tech (2027 Batch) student specializing in Backend Development and AI/Machine Learning.",
          siteName: siteMetadata.siteName,
          type: "website",
        }}
      />

      <section className="mx-auto mb-24 mt-6 w-full px-6 sm:mt-10 sm:px-14 md:px-20">
        <div className="mx-auto max-w-5xl">
          <FadeUp key="resume-card" duration={0.5}>
            <div className="rounded-2xl border border-accent/25 bg-background p-6 shadow-lg sm:p-10 md:p-12">
              {/* Header */}
              <div className="flex flex-col justify-between gap-6 border-b border-accent/20 pb-8 md:flex-row md:items-start">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-accent sm:text-4xl md:text-5xl">
                    SEERAM ABHIRAM
                  </h1>
                  <p className="mt-2 text-base font-semibold text-foreground sm:text-lg">
                    B.Tech Undergraduate (2027 Batch) · Software, Backend &amp;
                    AI/ML Internship Candidate
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-accent" />
                      {siteMetadata.location}
                    </span>
                    <a
                      href={`tel:${siteMetadata.phone}`}
                      className="inline-flex items-center gap-1.5 hover:text-accent"
                    >
                      <Phone className="h-4 w-4 text-accent" />
                      {siteMetadata.phone}
                    </a>
                    <a
                      href={`mailto:${siteMetadata.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-accent"
                    >
                      <Mail className="h-4 w-4 text-accent" />
                      {siteMetadata.email}
                    </a>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 print:hidden">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-background transition-transform duration-150 hover:scale-[1.03] hover:bg-accent/90"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Print / Save PDF</span>
                  </button>
                  <a
                    href={siteMetadata.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <LinkedinIcon className="h-4 w-4 text-accent" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={siteMetadata.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <GithubIcon className="h-4 w-4 text-accent" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Career Objective */}
              <div className="mt-8">
                <h2 className="border-b border-accent/20 pb-2 text-lg font-bold uppercase tracking-wider text-accent">
                  Career Objective
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
                  Motivated B.Tech undergraduate (Class of 2027) with hands-on
                  internship experience in Backend Development and AI–Machine
                  Learning. Seeking a challenging internship opportunity to
                  apply programming, database, and machine learning skills to
                  real-world engineering problems while contributing to a
                  collaborative development team.
                </p>
              </div>

              {/* Internship Experience */}
              <div className="mt-8">
                <h2 className="border-b border-accent/20 pb-2 text-lg font-bold uppercase tracking-wider text-accent">
                  Internship Experience
                </h2>
                <div className="mt-4 space-y-6">
                  {INTERNSHIPS.map((item) => (
                    <div key={item.role}>
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <h3 className="text-base font-bold text-foreground sm:text-lg">
                          {item.role}
                        </h3>
                        <span className="text-sm font-semibold text-accent">
                          {item.period}
                        </span>
                      </div>
                      <div className="flex flex-col justify-between gap-1 text-sm text-muted-foreground sm:flex-row">
                        <span className="font-medium">{item.organization}</span>
                        <span>{item.credentialId}</span>
                      </div>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-zinc-700 dark:text-zinc-300 sm:text-base">
                        {item.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="mt-8">
                <h2 className="border-b border-accent/20 pb-2 text-lg font-bold uppercase tracking-wider text-accent">
                  Education
                </h2>
                <div className="mt-4">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-base font-bold text-foreground sm:text-lg">
                      Bachelor of Technology (B.Tech)
                    </h3>
                    <span className="text-sm font-semibold text-accent">
                      Expected Graduation: 2027
                    </span>
                  </div>
                  <div className="flex flex-col justify-between gap-1 text-sm text-muted-foreground sm:flex-row">
                    <span>
                      Vignan&apos;s Institute of Information Technology,
                      Visakhapatnam (Affiliated to JNTU-GV Vizianagaram)
                    </span>
                    <span className="font-medium">Roll No: 23L31A05L5</span>
                  </div>
                </div>
              </div>

              {/* Technical Skills */}
              <div className="mt-8">
                <h2 className="border-b border-accent/20 pb-2 text-lg font-bold uppercase tracking-wider text-accent">
                  Technical Skills
                </h2>
                <div className="mt-4 divide-y divide-accent/10">
                  {TECHNICAL_SKILLS.map((skill) => (
                    <div
                      key={skill.category}
                      className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-4"
                    >
                      <span className="text-sm font-semibold text-foreground sm:text-base">
                        {skill.category}
                      </span>
                      <span className="text-sm text-zinc-700 dark:text-zinc-300 sm:col-span-2 sm:text-base">
                        {skill.items}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications & Verified Credentials */}
              <div className="mt-8">
                <h2 className="border-b border-accent/20 pb-2 text-lg font-bold uppercase tracking-wider text-accent">
                  Certifications &amp; Verified Credentials
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300 sm:text-base">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.title}>
                      <span className="font-semibold text-foreground">
                        {cert.title}
                      </span>{" "}
                      — {cert.issuer} ·{" "}
                      <span className="text-muted-foreground">
                        {cert.details}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
