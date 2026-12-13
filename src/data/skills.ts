import {
  SiC,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiJupyter,
} from "react-icons/si";
import { FaJava, FaServer, FaBrain, FaDatabase } from "react-icons/fa";
import { type SkillsShowcaseProps } from "@/components/skills/skills-showcase";

// Languages & Web
import HtmlSvg from "@/public/icons/html.svg";
import CsssSvg from "@/public/icons/css.svg";
import PythonSvg from "@/public/icons/python.svg";

// Tools and Tech
import GitSvg from "@/public/icons/git.svg";
import GithubSvg from "@/public/icons/github.svg";
import PostmanSvg from "@/public/icons/postman.svg";
import VscodeSvg from "@/public/icons/vscode.svg";

export const SKILLS_DATA: SkillsShowcaseProps["skills"] = [
  {
    sectionName: "Programming Languages",
    skills: [
      {
        name: "Python",
        icon: PythonSvg,
      },
      {
        name: "Java",
        icon: FaJava,
      },
      {
        name: "C",
        icon: SiC,
      },
      {
        name: "SQL",
        icon: FaDatabase,
      },
    ],
  },
  {
    sectionName: "Backend & Web",
    skills: [
      {
        name: "RESTful APIs",
        icon: FaServer,
      },
      {
        name: "HTML",
        icon: HtmlSvg,
      },
      {
        name: "CSS",
        icon: CsssSvg,
      },
      {
        name: "MySQL",
        icon: SiMysql,
      },
    ],
  },
  {
    sectionName: "AI & Machine Learning",
    skills: [
      {
        name: "NumPy",
        icon: SiNumpy,
      },
      {
        name: "Pandas",
        icon: SiPandas,
      },
      {
        name: "Scikit-learn",
        icon: SiScikitlearn,
      },
      {
        name: "Machine Learning",
        icon: FaBrain,
      },
    ],
  },
  {
    sectionName: "Tools & Platforms",
    skills: [
      {
        name: "Git",
        icon: GitSvg,
      },
      {
        name: "GitHub",
        icon: GithubSvg,
      },
      {
        name: "VS Code",
        icon: VscodeSvg,
      },
      {
        name: "Jupyter Notebook",
        icon: SiJupyter,
      },
      {
        name: "Postman",
        icon: PostmanSvg,
      },
    ],
  },
];
