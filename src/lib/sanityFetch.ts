import type { QueryParams } from "next-sanity";
import { sanityClient } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";

export async function sanityFetch<T>(query: string, params: QueryParams = {}) {
  if (!isSanityConfigured) return null as T | null;
  return sanityClient.fetch<T>(query, params);
}


