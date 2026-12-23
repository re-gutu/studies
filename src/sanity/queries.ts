import { defineQuery } from "next-sanity";

const STUDY_VISUAL_PROJECTION = /* groq */ `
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
  }
`;

const STUDY_TAGS_PROJECTION = /* groq */ `
  tags[]->{
    _id,
    name,
    "slug": slug.current
  }
`;

export const STUDIES_INDEX_QUERY = defineQuery(`
  *[_type == "study"]
  | order(coalesce(pinned, false) desc, coalesce(pinOrder, 999999) asc, studyDate desc, _createdAt desc) {
    _id,
    title,
    studyDate,
    ${STUDY_VISUAL_PROJECTION},
    details,
    pinned,
    pinOrder,
    technologies,
    ${STUDY_TAGS_PROJECTION},
    liveUrl,
    sourceUrl
  }
`);

export const STUDY_QUERY = defineQuery(`
  *[_type == "study" && _id == $id][0] {
    _id,
    title,
    studyDate,
    ${STUDY_VISUAL_PROJECTION},
    details,
    technologies,
    ${STUDY_TAGS_PROJECTION},
    liveUrl,
    sourceUrl,
    pinned,
    pinOrder
  }
`);
