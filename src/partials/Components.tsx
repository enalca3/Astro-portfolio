import type { ReactNode } from 'react';

import type { BlogPostEntry, BlogPostsPage, IFrontmatter } from '@/utils/Posts';

type SectionProps = {
  title?: ReactNode;
  children: ReactNode;
};

export const Section = ({ title, children }: SectionProps) => (
  <div className="mx-auto max-w-screen-lg px-3 py-6">
    {title && <div className="mb-6 text-2xl font-bold">{title}</div>}
    {children}
  </div>
);

export const GradientText = ({ children }: { children: ReactNode }) => (
  <span className="bg-gradient-to-br from-sky-500 to-cyan-400 bg-clip-text text-transparent">
    {children}
  </span>
);

type HeroAvatarProps = {
  title: ReactNode;
  description: ReactNode;
  avatar: ReactNode;
  socialButtons: ReactNode;
};

export const HeroAvatar = ({
  title,
  description,
  avatar,
  socialButtons,
}: HeroAvatarProps) => (
  <div className="flex flex-col items-center md:flex-row md:justify-between md:gap-x-24">
    <div>
      <h1 className="text-3xl font-bold">{title}</h1>
      <div className="mt-6 text-xl leading-9">{description}</div>
      <div className="mt-3 flex gap-1">{socialButtons}</div>
    </div>
    <div className="shrink-0">{avatar}</div>
  </div>
);

export const HeroSocial = ({ src, alt }: { src: string; alt: string }) => (
  <img
    className="h-12 w-12 hover:translate-y-1"
    src={src}
    alt={alt}
    loading="lazy"
  />
);

export const Logo = ({ icon, name }: { icon: ReactNode; name: string }) => (
  <div className="flex items-center bg-gradient-to-br from-sky-500 to-cyan-400 bg-clip-text text-xl font-bold text-transparent">
    {icon}
    {name}
  </div>
);

export const NavbarTwoColumns = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col gap-y-3 sm:flex-row sm:items-center sm:justify-between">
    {children}
  </div>
);

export const NavMenu = ({ children }: { children: ReactNode }) => (
  <nav>
    <ul className="flex gap-x-3 font-medium text-gray-200">{children}</ul>
  </nav>
);

export const NavMenuItem = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <li className="hover:text-white">
    <a href={href}>{children}</a>
  </li>
);

export const FooterCopyright = ({ site_name }: { site_name: string }) => (
  <div className="border-t border-gray-600 pt-5">
    <div className="text-sm text-gray-200">
      © Copyright {new Date().getFullYear()} by {site_name}. Built with ♥ by{' '}
      <a
        className="text-cyan-400 hover:underline"
        href="https://creativedesignsguru.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        CreativeDesignsGuru
      </a>
      .
    </div>
  </div>
);

export const ColorTags = {
  LIME: 'LIME',
  VIOLET: 'VIOLET',
  EMERALD: 'EMERALD',
  YELLOW: 'YELLOW',
  ROSE: 'ROSE',
  INDIGO: 'INDIGO',
} as const;

const tagColors: Record<keyof typeof ColorTags, string> = {
  LIME: 'bg-lime-400 text-lime-900',
  VIOLET: 'bg-violet-400 text-violet-900',
  EMERALD: 'bg-emerald-400 text-emerald-900',
  YELLOW: 'bg-yellow-400 text-yellow-900',
  ROSE: 'bg-rose-400 text-rose-900',
  INDIGO: 'bg-indigo-400 text-indigo-900',
};

export const Tags = ({
  color,
  children,
}: {
  color: keyof typeof ColorTags;
  children: ReactNode;
}) => (
  <span
    className={`rounded-md px-2 py-1 text-xs font-semibold ${tagColors[color]}`}
  >
    {children}
  </span>
);

type ProjectProps = {
  name: string;
  description: string;
  link: string;
  img: { src: string; alt: string };
  category: ReactNode;
};

export const Project = ({
  name,
  description,
  link,
  img,
  category,
}: ProjectProps) => (
  <div className="flex flex-col items-center gap-x-8 rounded-md bg-slate-800 p-3 md:flex-row">
    <div className="shrink-0">
      <a href={link}>
        <img
          className="h-36 w-36 hover:translate-y-1"
          src={img.src}
          alt={img.alt}
          loading="lazy"
        />
      </a>
    </div>
    <div>
      <div className="flex flex-col items-center gap-y-2 md:flex-row">
        <a className="hover:text-cyan-400" href={link}>
          <div className="text-xl font-semibold">{name}</div>
        </a>
        <div className="ml-3 flex flex-wrap gap-2">{category}</div>
      </div>
      <p className="mt-3 text-gray-400">{description}</p>
    </div>
  </div>
);

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));

export const BlogGallery = ({ postList }: { postList: BlogPostEntry[] }) => (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
    {postList.map((post) => (
      <a className="hover:translate-y-1" href={post.url} key={post.url}>
        <div className="overflow-hidden rounded-md bg-slate-800">
          <div className="aspect-[3/2]">
            <img
              className="h-full w-full object-cover object-center"
              src={post.frontmatter.imgSrc}
              alt={post.frontmatter.imgAlt}
              loading="lazy"
            />
          </div>
          <div className="px-3 pb-6 pt-4 text-center">
            <h2 className="text-xl font-semibold">{post.frontmatter.title}</h2>
            <div className="mt-1 text-xs text-gray-400">
              {formatDate(post.frontmatter.pubDate)}
            </div>
            <div className="mt-2 text-sm">{post.frontmatter.description}</div>
          </div>
        </div>
      </a>
    ))}
  </div>
);

export const PaginationHeader = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="text-center">
    <h1 className="text-3xl font-bold">{title}</h1>
    <div className="mt-3 text-gray-200">{description}</div>
  </div>
);

export const NewerOlderPagination = ({ page }: { page: BlogPostsPage }) => (
  <div className="flex justify-center gap-8">
    {page.url.prev && <a href={page.url.prev}>← Newer Posts</a>}
    {page.url.next && <a href={page.url.next}>Older Posts →</a>}
  </div>
);

export const PostHeader = ({
  content,
  author,
}: {
  content: IFrontmatter;
  author: string;
}) => (
  <>
    <h1 className="text-center text-3xl font-bold">{content.title}</h1>
    <div className="mt-2 text-center text-sm text-gray-400">
      By {author} on {formatDate(content.pubDate)}
    </div>
  </>
);

export const PostContent = ({
  content,
  children,
}: {
  content: IFrontmatter;
  children: ReactNode;
}) => (
  <div className="mx-auto mt-5 max-w-prose">
    <div className="aspect-[3/2]">
      <img
        className="h-full w-full rounded-lg object-cover object-center"
        src={content.imgSrc}
        alt={content.imgAlt}
        loading="lazy"
      />
    </div>
    <div className="prose prose-invert mt-8 prose-img:rounded-lg">
      {children}
    </div>
  </div>
);
