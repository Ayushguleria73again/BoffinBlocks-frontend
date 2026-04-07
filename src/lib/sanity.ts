import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "dw55ytxm",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-03-25",
  useCdn: false, // Set to true for production to use cache
});

// Since next-sanity might not have it, let's use the standard @sanity/image-url named export.
import { createImageUrlBuilder as imageUrlBuilder } from "@sanity/image-url";

const builder = imageUrlBuilder(client);

export function urlFor(source: { asset: { _ref: string } }) {
  return builder.image(source);
}
