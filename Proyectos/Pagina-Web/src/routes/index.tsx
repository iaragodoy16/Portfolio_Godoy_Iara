import { createFileRoute } from "@tanstack/react-router";

import { Book } from "@/components/Book";

const title = "Portfolio de Arquitectura — Pilar Carracedo";
const description =
  "Portfolio de arquitectura de Pilar Carracedo: un libro para hojear, con un proyecto en cada hoja.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center overflow-x-hidden bg-background py-8 font-sans text-foreground">
      <Book />
    </main>
  );
}
