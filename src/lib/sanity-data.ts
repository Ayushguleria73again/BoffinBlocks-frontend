import { client, urlFor } from "./sanity";
import { 
  SanityService, 
  SanityFeature, 
  SanityProject, 
  SanityJob, 
  SanityTestimonial, 
  SanityFAQ, 
  SanityImage,
  SanityPost
} from "@/types";

interface SanityResponseItem {
  _id?: string;
  title?: string;
  description?: string;
  color?: string;
  icon?: string;
  quote?: string;
  name?: string;
  designation?: string;
  image?: SanityImage;
  question?: string;
  answer?: string;
  slug?: { current: string };
  category?: string;
  results?: string;
  tags?: string[];
  location?: string;
  type?: string;
}

const DEFAULT_REVALIDATE = 60; // 60 seconds ISR

export async function fetchServices(): Promise<SanityService[]> {
  const data = await client.fetch(
    `*[_type == "service"] | order(order asc)`,
    {},
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
  return (data || []).map((s: SanityResponseItem) => ({
    title: s.title || "",
    description: s.description || "",
    color: s.color || "#000000",
    iconName: s.icon || "Terminal2"
  }));
}

export async function fetchFeatures(): Promise<SanityFeature[]> {
  const data = await client.fetch(
    `*[_type == "feature"] | order(order asc)`,
    {},
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
  return (data || []).map((f: SanityResponseItem) => ({
    title: f.title || "",
    description: f.description || "",
    color: f.color || "#000000",
    iconName: f.icon || "Rocket"
  }));
}

export async function fetchProjects(): Promise<SanityProject[]> {
  const data = await client.fetch(
    `*[_type == "project"] | order(order asc)`,
    {},
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
  return (data || []).map((p: SanityResponseItem) => ({
    _id: p._id || "",
    title: p.title || "",
    slug: p.slug || { current: "" },
    category: p.category || "",
    description: p.description || "",
    results: p.results || "",
    tags: p.tags || [],
    iconName: p.icon || "Target",
    image: p.image
  }));
}

export async function fetchJobs(): Promise<SanityJob[]> {
  const data = await client.fetch(
    `*[_type == "job"] | order(order asc)`,
    {},
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
  return (data || []).map((j: SanityResponseItem) => ({
    _id: j._id || "",
    title: j.title || "",
    location: j.location || "Remote",
    type: j.type || "Full-time",
    description: j.description || ""
  }));
}

export async function fetchTestimonials(): Promise<SanityTestimonial[]> {
  const data = await client.fetch(
    `*[_type == "testimonial"] | order(order asc)`,
    {},
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
  return (data || []).map((t: SanityResponseItem) => ({
    quote: t.quote || "",
    name: t.name || "",
    designation: t.designation || "",
    src: t.image ? urlFor(t.image).url() : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }));
}

export async function fetchFAQs(): Promise<SanityFAQ[]> {
  const data = await client.fetch(
    `*[_type == "faq"] | order(order asc)`,
    {},
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
  return (data || []).map((f: SanityResponseItem) => ({
    question: f.question || "",
    answer: f.answer || ""
  }));
}

export async function fetchBlogPosts(): Promise<SanityPost[]> {
  const data = await client.fetch(
    `*[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      publishedAt,
      image,
      body,
      excerpt
    }`,
    {},
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
  return data || [];
}

export async function fetchBlogPost(slug: string): Promise<SanityPost | null> {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0]`,
    { slug },
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
}

export async function fetchBlogPostSlugs(): Promise<{ slug: string }[]> {
  return client.fetch(
    `*[_type == "post"] { "slug": slug.current }`,
    {},
    { next: { revalidate: DEFAULT_REVALIDATE } }
  );
}

// Legacy support for backward compatibility during transition
export async function fetchSanityData() {
  const [services, features, testimonials, faqs, projects, jobs] = await Promise.all([
    fetchServices(),
    fetchFeatures(),
    fetchTestimonials(),
    fetchFAQs(),
    fetchProjects(),
    fetchJobs()
  ]);
  return { services, features, testimonials, faqs, projects, jobs };
}
