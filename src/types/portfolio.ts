// Shared portfolio content contracts; edit these shapes when adding new portfolio fields.

import type { Key, ReactNode } from "react";

export type PortfolioProfile = {
  name: string;
  role: string;
  location: string;
  availability: string;
  email: string;
  github: string;
  linkedin: string;
  introduction: string;
  biography: string[];
};

export type Service = {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
};

export type Project = {
  slug: Key | null | undefined;
  platform: string;
  title: ReactNode;
  metricValue: ReactNode;
  metricLabel: ReactNode;
  preview: ReactNode;
  number: string;
  name: string;
  category: string;
  year: string;
  description: string;
  outcome: string;
  tags: string[];
  artwork: "northstar" | "goodform" | "fieldnotes";
  href: string;
};

export type Principle = {
  number: string;
  title: string;
  description: string;
};

export type FAQ = {
  question: string;
  answer: string;
};
