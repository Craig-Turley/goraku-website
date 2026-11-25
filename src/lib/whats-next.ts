type WhatsNextSection = {
  id: string
  title: string
  content: string
}

export const whatsNextSections: WhatsNextSection[] = [
  {
    id: "about-myself",
    title: "Why build Goraku?",
    content: `
      Currently, I (the developer of Goraku, not an AI btw) am a one man team working on this project, currently work as a Software Engineer in Tokyo and have been learning Japanese for a number of years now.

      The ecosystem for immersion learning is getting larger as the years go by, and there are many great tools on desktop that have provided me with a lot of value and
      ways of immersing in my target language.

      The problem I found (especially after moving to Japan and having more time on my phone due to constantly using public transportation)
      is that there is no comfortable way to do this on mobile and still have the convenience of integrating with Anki. There are other options on the market, but 
      they usually come with a catch that interrupts my workflow too much, like adopting a new flashcard system, or not being able to customize parts of the experiences.

      I want to build Goraku to be a tool that can fill that space and provide a frictionless and pleasent immersion experience on mobile. Please see below for future short-term and
      long-term plans. Please feel free to provide any thoughts you might have including but NOT limited to bugs, feature requests, general feedback, etc. 
    `,
  },
  {
    id: "short-term-goals",
    title: "Short-Term Goals",
    content: `
* Improve YouTube integration to be just one click (rather than enabling captions after finding a video)
* Direct YouTube link input
* Direct dictionary search (translation app style)
* Horizontal Viewing capabilites
* Video and Audio field capability
* Improve scanning
`,
  },
  {
    id: "long-term-goals",
    title: "Long-Term Goals",
    content: `
* Potential integration with other video streaming services (legally)
* Expand supported languages 
* Revamped design - current design is very basic as I am not a designer
   - This website included (currently just using [shadcn](https://ui.shadcn.com) as a baseline)
* Website scanning
    `,
  },
]

export const communityFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdiz1SJeKvjR_tIBAIIDdrS3amLLL1pzAqulhCBybs2gCqQUQ/viewform"
