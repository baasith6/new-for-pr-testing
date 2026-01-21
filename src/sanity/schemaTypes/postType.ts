import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  icon: () => "📝",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "The main title of your blog post",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "URL-friendly version of the title (auto-generated from title)",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "string",
      description: "Author name (e.g., 'AIXAU Team' or your name)",
      initialValue: "AIXAU Team",
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      description: "Short summary that appears on the blog listing page",
      rows: 3,
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      description: "Featured image for the blog post",
      options: { hotspot: true },
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      description: "Select one or more categories for this post",
      of: [{ type: "reference", to: [{ type: "category" }] }],
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      description: "When this post was/will be published",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      description: "Main content of your blog post (supports rich text formatting)",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      description: "Custom SEO metadata (optional - defaults to title and excerpt)",
      fields: [
        defineField({ name: "title", title: "SEO Title", type: "string", description: "Custom title for search engines" }),
        defineField({ name: "description", title: "SEO Description", type: "text", rows: 3, description: "Custom description for search engines" }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      author: "author",
      publishedAt: "publishedAt",
      media: "coverImage",
    },
    prepare({ title, author, publishedAt, media }) {
      return {
        title,
        subtitle: author ? `${author} • ${publishedAt ? new Date(publishedAt).toLocaleDateString() : "Draft"}` : "Draft",
        media,
      };
    },
  },
});


