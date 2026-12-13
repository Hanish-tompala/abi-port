import Head from "next/head";

import { NextSeo } from "next-seo";

import LandingHero from "@/components/landing-hero";
import SkillsShowcase from "@/components/skills/skills-showcase";
import ProjectShowcase from "@/components/projects/project-showcase";
import { PROJECT_SHOWCASE } from "@/data/projects";
import { SKILLS_DATA } from "@/data/skills";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Home() {
  return (
    <>
      <NextSeo
        title="Seeram Abhiram | Software, Backend & AI/ML Developer"
        description="Portfolio of Seeram Abhiram, a B.Tech undergraduate (2027 Batch) at Vignan's Institute of Information Technology, Visakhapatnam, with internship experience in Backend Development and AI-Machine Learning."
        canonical={siteMetadata.siteUrl}
        openGraph={{
          url: siteMetadata.siteUrl,
          title: "Seeram Abhiram - Software, Backend & AI/ML Developer",
          description:
            "Explore the portfolio of Seeram Abhiram, B.Tech (2027 Batch) student specializing in Backend Development, Python, Java, MySQL, and AI/Machine Learning.",
          images: [
            {
              url: `${siteMetadata.siteUrl}${siteMetadata.twitterImage}`,
              alt: "Seeram Abhiram - Portfolio Image",
            },
          ],
          siteName: siteMetadata.siteName,
          type: "website",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
        additionalMetaTags={[
          {
            property: "keywords",
            content:
              "Seeram Abhiram, Software Developer, Backend Developer, AI ML Intern, Python, Java, SQL, MySQL, Vignan's Institute of Information Technology, Visakhapatnam, Portfolio",
          },
        ]}
      />
      <Head>
        {siteMetadata.googleSiteVerification && (
          <meta
            name="google-site-verification"
            content={siteMetadata.googleSiteVerification}
          />
        )}
      </Head>
      <LandingHero />
      <SkillsShowcase skills={SKILLS_DATA} />
      <ProjectShowcase projects={PROJECT_SHOWCASE} />
    </>
  );
}
