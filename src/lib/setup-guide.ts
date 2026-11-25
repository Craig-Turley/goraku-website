type SetupSection = {
  id: string
  title: string
  content: string
}

// Edit the Markdown below to expand the setup guide. Keep IDs stable for direct links.
export const setupSections: SetupSection[] = [
  {
    id: "model-setup",
    title: "Model setup",
    content: `
      The ultimate goal of sentence mining is to create new flashcards (obviously lol).

      When creating flashcards, it's common to have multiple cards that use the same information. For example, consider the following:

      **Card 1**
      > Q: 娯楽（ごらく）
      > A: amusement

      **Card 2**
      > Q: 娯楽
      > A: ごらく

      Both cards use the same underlying information:

      > Word: 娯楽
      > Reading: ごらく
      > Meaning: amusement

      In Anki, this information is organized using three concepts:

      - **Model (Note Type):** Defines which fields are available and how cards are generated.
      - **Note:** Contains the actual information stored in those fields.
      - **Card:** A flashcard generated from a note using one of the model's templates.

      The key idea is that **one Note can generate multiple Cards**, depending on how its Model is configured.

      ### Creating a Model in Goraku

      1. Open **Models** in Goraku and create a new model.
      2. Give it a name and choose the fields you want to use.
      3. Configure the card templates that determine what appears on the front and back of each card.
      4. Save your model so you can use it when creating flashcards.
    `,
  },
  {
    id: "default-model",
    title: "What does a default model mean?",
    content: `
      Your **default model** is the model Goraku uses for quick-add. Selecting one lets you queue a word without choosing a model each time.

      Choose the model you use most often as your default. This is a setting in **Goraku**—it does not change Anki’s own default note type.
    `,
  },
  {
    id: "decks",
    title: "Decks and existing Anki decks",
    content: `
      Decks are what store your flashcards and allow you to review them. 

      To export to an existing Anki deck, **give your deck in Goraku exactly the same name as that deck in Anki**. Use that deck for your export, then import the exported cards into Anki.

      For example, if you already have an Anki deck named **Mining**, name your Goraku deck **Mining** too.

      > Matching the name lets you target an existing deck. It does not sync the contents of that deck back into Goraku.
    `,
  },
]
