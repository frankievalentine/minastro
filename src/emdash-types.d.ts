/**
 * Bridge between the generated EmDash types and the query helpers.
 *
 * The canonical artifacts are the committed, generated files:
 *   .emdash/types.ts   - collection interfaces (run `bun run types:generate`)
 *   .emdash/schema.json - schema snapshot emitted alongside the types
 *
 * This file contains no field definitions. It maps collection slugs to the
 * generated interfaces so `getEmDashCollection` / `getEmDashEntry` infer
 * typed data.
 */

import type {
  Home,
  HomeHighlight,
  ListingHeader,
  NavigationIcon,
  NewsletterPage,
  Page,
  Post,
  Project,
} from "../.emdash/types";

declare module "emdash" {
  interface EmDashCollections {
    posts: Post;
    projects: Project;
    pages: Page;
    home: Home;
    home_highlights: HomeHighlight;
    listing_headers: ListingHeader;
    newsletter_page: NewsletterPage;
    navigation_icons: NavigationIcon;
  }
}
