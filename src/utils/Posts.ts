export interface IFrontmatter {
  title: string;
  description: string;
  pubDate: string;
  imgSrc: string;
  imgAlt: string;
  draft?: boolean;
}

export interface BlogPostEntry {
  url: string;
  frontmatter: IFrontmatter;
}

export interface BlogPostsPage {
  data: BlogPostEntry[];
  currentPage: number;
  url: {
    prev?: string;
    next?: string;
  };
}

export const sortByDate = (posts: BlogPostEntry[]) => {
  return posts.sort(
    (a, b) =>
      new Date(b.frontmatter.pubDate).valueOf() -
      new Date(a.frontmatter.pubDate).valueOf(),
  );
};
