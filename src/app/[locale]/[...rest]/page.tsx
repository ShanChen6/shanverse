import { notFound } from "next/navigation";

// Any URL no page matches lands here, so it gets the site's own 404 inside the root layout.
export default function CatchAll() {
  notFound();
}
