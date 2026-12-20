import HierarchyBranch from "@/components/HierarchyBranch";
import Link from "next/link";
import { postUrl, postsInCategory, type BlogPost } from "@/lib/blog";
import { blogCategories, categoryChildren, categoryUrl } from "@/lib/blog-taxonomy";
import TableOfContents from "@/components/TableOfContents";

export default function BlogHierarchy({ containerId, currentPost, categorySlug }: {
  containerId: string;
  currentPost?: BlogPost;
  categorySlug?: string;
}) {
  const currentCategory = blogCategories.find((category) => category.slug === categorySlug);
  const activeSlug = currentPost?.category ?? categorySlug;
  const mainCategories = blogCategories.filter((category) => !category.parent);

  return (
    <aside className="order-2 min-w-0 sm:order-1 sm:sticky sm:top-20 sm:max-h-[calc(100dvh-6rem)] sm:overflow-y-auto">
      <nav aria-label="Blog hierarchy" className="max-h-72 overflow-y-auto rounded-lg border border-line bg-white sm:max-h-none sm:overflow-visible">
        <Link href="/blog" aria-current={!activeSlug ? "page" : undefined} className="block border-b border-line px-4 py-4 font-bold">
          Blog
        </Link>
        <div className="divide-y divide-line">
          {mainCategories.map((main) => {
            const children = categoryChildren(main.slug);
            const mainActive = activeSlug === main.slug || children.some((child) => child.slug === activeSlug);
            return (
              <HierarchyBranch key={main.slug} label={main.name} href={categoryUrl(main)} expanded={mainActive} current={currentCategory?.slug === main.slug}>
                <div className="border-t border-line py-1">
                  {children.map((child) => {
                    const childActive = activeSlug === child.slug;
                    return (
                      <HierarchyBranch key={child.slug} nested label={child.name} href={categoryUrl(child)} expanded={childActive} current={currentCategory?.slug === child.slug}>
                        <ul className="ml-6 border-l border-line py-1">
                          {postsInCategory(child.slug).map((post) => (
                            <li key={post.slug}>
                              <Link href={postUrl(post)} aria-current={currentPost?.slug === post.slug ? "page" : undefined} className={`block px-4 py-2 text-sm leading-5 ${currentPost?.slug === post.slug ? "border-l-4 border-accent bg-oil-800 font-semibold" : "text-muted hover:bg-oil-800 hover:text-accent"}`}>{post.title}</Link>
                            </li>
                          ))}
                        </ul>
                      </HierarchyBranch>
                    );
                  })}
                  {postsInCategory(main.slug).filter((post) => post.category === main.slug).map((post) => (
                    <Link key={post.slug} href={postUrl(post)} aria-current={currentPost?.slug === post.slug ? "page" : undefined} className={`block px-6 py-2 text-sm leading-5 ${currentPost?.slug === post.slug ? "bg-oil-800 font-semibold" : "text-muted hover:text-accent"}`}>{post.title}</Link>
                  ))}
                </div>
              </HierarchyBranch>
            );
          })}
        </div>
      </nav>
      <div className="mt-5"><TableOfContents containerId={containerId} variant="sidebar" /></div>
    </aside>
  );
}
