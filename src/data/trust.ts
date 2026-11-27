/**
 * Trust content that only real information can fill. Every block that uses these stays hidden
 * until it has real content — never add placeholder names, photos or reviews here.
 */

export interface Owner {
  name: string;
  /** e.g. "Owner & Lead Technician" */
  role: string;
  /** Path under /public, e.g. "/images/owner.webp" (square-ish photo works best) */
  photo: string;
  /** 2–4 sentences in the owner's own words */
  bio: string;
}

export interface Review {
  author: string;
  /** City or neighbourhood, e.g. "Kirkland, WA" */
  city: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  source: "Google";
}

/** Shown as "Meet the Owner" on the About page once set */
export const OWNER: Owner | null = null;

/** Real Google reviews, copied word for word. Shown on the homepage once there is at least one */
export const REVIEWS: Review[] = [];

/** Link to the Google Business Profile reviews (shown with the reviews once set) */
export const GOOGLE_REVIEWS_URL = "";
