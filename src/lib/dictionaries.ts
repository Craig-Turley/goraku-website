export const dictionaryLanguages = {
  ja: { name: "Japanese", nativeName: "日本語" },
}

type Dictionary = {
  id: string
  name: string
  description: string
  language: keyof typeof dictionaryLanguages
  downloadUrl: string | null
  license?: string
}

export const dictionaries: Dictionary[] = [
  {
    id: "jitendex",
    language: "ja",
    name: "Jitendex",
    description: "A richer extension on the JMDict library.",
    downloadUrl: "https://github.com/Craig-Turley/goraku-dictionaries/releases/download/v1.0.0/jitendex.zip",
    license: `
        ### Jitendex — License & Attribution

        **Creator:** Stephen Kraus

        **Copyright:** © 2025 Stephen Kraus (as stated in the project's legal notice).

        **License:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/)

        **Source:** [Jitendex](https://jitendex.org/)

        **Official Attribution and Licensing:** [Jitendex Legal Notice](https://jitendex.org/pages/legal.html)

        **Additional Sources and Attribution:**

        - **JMdict (EDRDG):** Japanese dictionary data provided by the Electronic Dictionary Research and Development Group. [Source and License](https://www.edrdg.org/edrdg/licence.html).
        - **Tatoeba:** Japanese and English example sentences. Licensed under [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/). [Source](https://tatoeba.org/).
        - **Kanji alive:** Example pronunciation audio. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Source](https://kanjialive.com/).
        - **JmdictFurigana:** Furigana positional data, distributed under a Creative Commons Attribution-ShareAlike license. [Source](https://github.com/Doublevil/JmdictFurigana).

        **Modifications:** Converted from the original Yomitan-compatible distribution format into a format supported by our application.

        The original dictionary data remains subject to its applicable licensing terms, including those of incorporated third-party materials.
      `,
  },
  {
    id: "jmdict",
    language: "ja",
    name: "JMDict",
    description:
      "English dictionary with exmaple sentences that have provided english translations",
    downloadUrl: "https://github.com/Craig-Turley/goraku-dictionaries/releases/download/v1.0.0/jmdict.zip",
    license: `
        ### JMdict — License & Attribution

        **Creator:** James William Breen and the Electronic Dictionary Research and Development Group (EDRDG).

        **License:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/)

        **Source:** [JMdict / EDICT Dictionary Project](https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project)

        **Official Licensing Conditions:** [EDRDG General Dictionary Licence Statement](https://www.edrdg.org/edrdg/licence.html)

        **Modifications:** Converted from the original Yomitan-compatible distribution format into a format supported by our application.

        The original dictionary data remains subject to its applicable licensing terms.
      `,
  },
]
