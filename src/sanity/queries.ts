import { defineQuery } from "next-sanity";

export const CATEGORIES_WITH_STUDIES_QUERY = defineQuery(`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    "studies": *[_type == "study" && references(^._id) && defined(slug.current)] | order(_createdAt desc) {
      _id,
      title,
      "slug": slug.current,
      "coverVisual": visuals[0]
    }
  }
`);

export const STUDY_QUERY = defineQuery(`
  *[_type == "study" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category->{
      _id,
      title,
      "slug": slug.current
    },
    body,
    visuals[]{
      _key,
      asset,
      hotspot,
      crop,
      alt,
      caption
    }
  }
`);
