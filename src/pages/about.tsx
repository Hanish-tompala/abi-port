import { NextSeo } from "next-seo";

import AboutHero from "@/components/about-hero";
import ExperienceShowcaseList from "@/components/experience/experience-showcase-list";
import { EXPERIENCE } from "@/data/experience";
import { EDUCATION } from "@/data/education";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function About() {
  return (
    <>
      <NextSeo
        title="About Seeram Abhiram | Software, Backend & AI/ML Developer"
        description="Learn more about Seeram Abhiram, a B.Tech undergraduate (2027 Batch) at Vignan's Institute of Information Technology, Visakhapatnam, with experience in Backend Development and AI-Machine Learning."
        canonical={`${siteMetadata.siteUrl}/about`}
        openGraph={{
          url: `${siteMetadata.siteUrl}/about`,
          title: "Learn About Seeram Abhiram - Software & AI/ML Developer",
          description:
            "Discover the education, internship experience, and technical skills of Seeram Abhiram in Backend Development and AI-Machine Learning.",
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
              "Seeram Abhiram, About, B.Tech 2027, Vignan's Institute of Information Technology, Backend Developer, AI ML Intern, Python, Java, Visakhapatnam",
          },
        ]}
      />
      <AboutHero />
      <ExperienceShowcaseList title="Experience" details={EXPERIENCE} />
      <ExperienceShowcaseList title="Education" details={EDUCATION} />
    </>
  );
}
