import { type SchemaTypeDefinition } from "sanity";

import { categoryType } from "@/sanity/schemaTypes/categoryType";
import { jobType } from "@/sanity/schemaTypes/jobType";
import { pageType } from "@/sanity/schemaTypes/pageType";
import { postType } from "@/sanity/schemaTypes/postType";
import { productType } from "@/sanity/schemaTypes/productType";
import { siteSettingsType } from "@/sanity/schemaTypes/siteSettingsType";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettingsType,
  pageType,
  productType,
  jobType,
  categoryType,
  postType,
];


