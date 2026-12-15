import { defineField, defineType } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug (URL)",
      options: {
        source: "title",
        maxLength: 64,
      },
    }),
    defineField({
      name: "description",
      type: "text",
      title: "Description",
    }),
  ],
});
