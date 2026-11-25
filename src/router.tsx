import { createBrowserRouter } from "react-router"

import App from "@/App"
import { DictionariesPage } from "@/pages/dictionaries-page"
import { HomePage } from "@/pages/home-page"
import { NotFoundPage } from "@/pages/not-found-page"
import { SetupPage } from "@/pages/setup-page"
import { setupSections } from "@/lib/setup-guide"
import type { PageHandle } from "@/lib/page-navigation"
import { WhatsNextPage } from "@/pages/whats-next-page"
import { whatsNextSections } from "@/lib/whats-next"

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
        handle: {
          title: "Goraku — Make every word yours",
          sections: [
            { id: "main", label: "Goraku" },
            { id: "about-goraku-title", label: "What is Goraku?" },
          ],
        } satisfies PageHandle,
      },
      {
        path: "dictionaries",
        element: <DictionariesPage />,
        handle: {
          title: "Dictionaries — Goraku",
          sections: [
            { id: "main", label: "Dictionaries" },
            { id: "dictionary-install-title", label: "How to Install" },
          ],
        } satisfies PageHandle,
      },
      {
        path: "setup",
        element: <SetupPage />,
        handle: {
          title: "Setup — Goraku",
          sections: setupSections.map((section) => ({
            id: section.id,
            label: section.title,
          })),
        } satisfies PageHandle,
      },
      {
        path: "whats-next",
        element: <WhatsNextPage />,
        handle: {
          title: "What's Next? — Goraku",
          sections: [
            ...whatsNextSections.map((section) => ({
              id: section.id,
              label: section.title,
            })),
            { id: "community-form", label: "Share your thoughts" },
          ],
        } satisfies PageHandle,
      },
      {
        path: "*",
        element: <NotFoundPage />,
        handle: { title: "Page not found — Goraku" },
      },
    ],
  },
])
