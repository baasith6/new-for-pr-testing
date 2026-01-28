import { defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "comingSoon",
      title: "Coming Soon",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "pilotReady",
      title: "Pilot-ready",
      type: "boolean",
      initialValue: false,
      description: "Mark true if this platform is available for pilots/co-development.",
    }),
    defineField({
      name: "domains",
      title: "Domains",
      type: "array",
      of: [
        {
          type: "string",
          options: {
            list: ["AI", "Automation", "Robotics", "IoT", "NFC"],
          },
        },
      ],
      description: "Used for filtering and discovery (Platform Explorer).",
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Platform/product image for display on homepage and product pages.",
    }),
    defineField({
      name: "highlights",
      title: "Highlights",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [{ type: "block" }],
    }),
  ],
});


