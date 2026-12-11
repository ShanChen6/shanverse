export type SearchDocumentType = "post" | "project" | "game" | "category" | "tag";

export type SearchDocument = {
  id: string;
  type: SearchDocumentType;
  title: string;
  description: string;
  href: string;
  category?: string;
  tags: string[];
  techStack?: string[];
  featured?: boolean;
  timestamp?: number;
};

export type SearchCategory = {
  id: string;
  name: string;
  slug: string;
};
