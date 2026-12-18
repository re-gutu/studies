import { defineQuery } from "next-sanity";

export const STUDIES_INDEX_QUERY = defineQuery(`
  *[_type == "study"]
  | order(coalesce(pinned, false) desc, coalesce(pinOrder, 999999) asc, studyDate desc, _createdAt desc) {
    _id,
    title,
    studyDate,
    visual {
      mediaType,
      image {
        asset,
        hotspot,
        crop
      },
      videoUrl,
      alt,
      caption
    },
    pinned,
    pinOrder,
    technologies,
    tags[]->{
      _id,
      name,
      "slug": slug.current
    }
  }
`);

export const STUDY_QUERY = defineQuery(`
  *[_type == "study" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    studyDate,
    cover {
      asset,
      hotspot,
      crop,
      alt
    },
    visuals[]{
      _key,
      mediaType,
      image {
        asset,
        hotspot,
        crop
      },
      videoUrl,
      alt,
      caption
    },
    details,
    technologies,
    tags[]->{
      _id,
      title,
      "slug": slug.current
    },
    liveUrl,
    sourceUrl,
    pinned,
    pinOrder
  }
`);
