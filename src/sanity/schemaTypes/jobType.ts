import { defineField, defineType } from "sanity";

export const jobType = defineType({
  name: "job",
  title: "Job",
  type: "document",
  icon: () => "💼",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "e.g. Remote, On-site (City), Hybrid",
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      description: "e.g. Full-time, Contract, Internship",
    }),
    defineField({
      name: "level",
      title: "Level",
      type: "string",
      description: "e.g. Junior, Mid, Senior",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "Short description shown on the careers page",
    }),
    defineField({
      name: "body",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "applyUrl",
      title: "Apply URL",
      type: "url",
      description: "Optional: link to an external application form",
    }),
    defineField({
      name: "applyEmail",
      title: "Apply Email",
      type: "string",
      description: "Optional: email address for applications (defaults to careers@aixau.com)",
    }),
    defineField({
      name: "active",
      title: "Active",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Lower numbers appear first",
      initialValue: 10,
    }),
  ],
  preview: {
    select: { title: "title", location: "location", active: "active" },
    prepare({ title, location, active }) {
      return {
        title,
        subtitle: `${active === false ? "Inactive" : "Active"}${location ? ` • ${location}` : ""}`,
      };
    },
  },
});


