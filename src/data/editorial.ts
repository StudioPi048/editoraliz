export interface EditorialMetadata {
  author?: string;
  summary?: string;
  themes?: string[];
  pages?: number;
  format?: string;
  edition?: string;
  year?: number;
}

// Only confirmed editorial records belong here. Missing fields stay hidden.
export const editorial: Record<string, EditorialMetadata> = {};