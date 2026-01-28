import { groq } from "next-sanity";

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  companyName,
  tagline,
  defaultSeoTitle,
  defaultSeoDescription,
  social
}`;

export const pageBySlugQuery = groq`*[_type == "page" && slug.current == $slug][0]{
  title,
  summary,
  content,
  seo
}`;

export const pageSlugsQuery = groq`*[_type == "page" && defined(slug.current)][]{
  "slug": slug.current
}`;

export const productsQuery = groq`*[_type == "product"]|order(name asc){
  _id,
  name,
  "slug": slug.current,
  comingSoon,
  pilotReady,
  domains,
  shortDescription,
  image,
  highlights
}`;

export const postsQuery = groq`*[_type == "post" && defined(slug.current)]|order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  author,
  excerpt,
  publishedAt,
  coverImage,
  "categories": categories[]->{
    title,
    "slug": slug.current
  }
}`;

export const postSlugsQuery = groq`*[_type == "post" && defined(slug.current)][]{
  "slug": slug.current,
  _updatedAt
}`;

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0]{
  title,
  author,
  excerpt,
  publishedAt,
  coverImage,
  body,
  "categories": categories[]->{
    title,
    "slug": slug.current
  },
  seo
}`;

export const jobsQuery = groq`*[_type == "job" && active != false]|order(order asc, _createdAt desc){
  _id,
  title,
  "slug": slug.current,
  location,
  type,
  level,
  summary,
  body,
  applyUrl,
  applyEmail
}`;

export const jobBySlugQuery = groq`*[_type == "job" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  location,
  type,
  level,
  summary,
  body,
  applyUrl,
  applyEmail
}`;


