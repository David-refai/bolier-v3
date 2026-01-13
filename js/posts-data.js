// posts-data.js
export const posts = [
  {
    id: "1",
    title: "Campus life: tips for first week",
    excerpt: "Snabba tips för att komma igång första veckan på campus.",
    content:
      "Första veckan kan kännas rörig – det är helt normalt.\n\n" +
      "1) Gör en enkel plan: skriv ner tider för föreläsningar, labbar och deadlines.\n\n" +
      "2) Hitta dina “bas-platser”: biblioteket, en lugn studiehörna och en bra lunchplats.\n\n" +
      "3) Prata med minst en ny person per dag. Nätverk hjälper mer än du tror.\n\n" +
      "4) Sätt rimliga mål: fokusera på att skapa rutin, inte perfektion.\n\n" +
      "Avslutningsvis: var snäll mot dig själv – första veckan är till för att landa.",
    author: "David",
    date: "2026-01-10",
    category: "Campus",
    image: "https://picsum.photos/seed/post1/800/500",
    imageAlt: "Students walking on campus",
    isFeatured: true,
    isPopular: false,
    rate: 3.5
  },
  {
    id: "2",
    title: "Study hacks that actually work",
    excerpt: "Enkla rutiner som förbättrar fokus och planering.",
    content:
      "Det finns massor av “study hacks”, men några få funkar nästan alltid.\n\n" +
      "• Pomodoro 25/5: 25 minuter fokus, 5 minuter paus. Efter 4 rundor – längre paus.\n\n" +
      "• Aktiv återkallelse: stäng anteckningarna och förklara med egna ord.\n\n" +
      "• Spaced repetition: repetera lite varje dag istället för allt dagen innan.\n\n" +
      "• Studera i block: dela upp “läsa”, “öva”, “sammanfatta” i separata pass.\n\n" +
      "Poängen: konsekvens slår intensitet. 60 minuter om dagen i 7 dagar slår 7 timmar på en kväll.",
    author: "Sara",
    date: "2026-01-09",
    category: "Study",
    image: "https://picsum.photos/seed/post2/800/500",
    imageAlt: "Notebook and laptop on a desk",
    isFeatured: true,
    isPopular: false,
    rate: 3.2
  },
  {
    id: "3",
    title: "Clean notes in 15 minutes",
    excerpt: "En snabb metod för att få ordning på anteckningar utan stress.",
    content:
      "Om dina anteckningar är kaos – testa 15-minutersregeln.\n\n" +
      "Steg 1 (5 min): Markera rubriker och viktiga begrepp.\n\n" +
      "Steg 2 (5 min): Skriv 3–5 punkter som sammanfattar lektionen.\n\n" +
      "Steg 3 (5 min): Skapa 3 frågor som du borde kunna svara på.\n\n" +
      "Nästa dag: svara på frågorna utan att titta. Det är där lärandet händer.\n\n" +
      "Det här tar lite tid, men sparar mycket tid innan tentan.",
    author: "Noah",
    date: "2026-01-08",
    category: "Study",
    image: "https://picsum.photos/seed/post3/800/500",
    imageAlt: "Highlighter and notes on a table",
    isFeatured: false,
  isPopular: true,
    rate: 4.2
  },
  {
    id: "4",
    title: "Student events: how to network without being awkward",
    excerpt: "Små knep för att prata med folk på event och mingel.",
    content:
      "Networking behöver inte kännas som “säljsnack”.\n\n" +
      "Börja med något enkelt: “Hej! Vad läser du?” eller “Vad fick dig att komma hit idag?”\n\n" +
      "Lyssna 70% – prata 30%. Ställ följdfrågor och få personen att känna sig sedd.\n\n" +
      "Ha en kort introduktion redo: namn + vad du pluggar + vad du är nyfiken på.\n\n" +
      "Avsluta snyggt: “Kul att snacka! Ska vi connecta på LinkedIn?”\n\n" +
      "Tips: Sätt mål på 2–3 bra samtal, inte 20 snabba.",
    author: "Lina",
    date: "2026-01-07",
    category: "Events",
    image: "https://picsum.photos/seed/post4/800/500",
    imageAlt: "People talking at a student event",
    isFeatured: false,
  isPopular: true,
    rate: 4.8
  },
  {
    id: "5",
    title: "A simple checklist for group projects",
    excerpt: "Så håller ni tempo och undviker kaos i grupparbete.",
    content:
      "Grupparbeten går ofta sönder på kommunikation och otydlighet.\n\n" +
      "Checklista:\n\n" +
      "1) Bestäm scope: vad ska vara klart, och vad är “nice to have”?\n\n" +
      "2) Skapa tydliga tickets: en uppgift = ett tydligt mål.\n\n" +
      "3) Bestäm kodstandard: format, namn, branch-struktur, PR-regler.\n\n" +
      "4) Daglig sync 10 min: vad gjorde jag? vad gör jag? blockerare?\n\n" +
      "5) Demo varje vecka: tidig feedback sparar er.\n\n" +
      "Om ni gör bara en sak: skriv ner ansvar + deadlines. Allt blir enklare direkt.",
    author: "David",
    date: "2026-01-06",
    category: "Campus",
    image: "https://picsum.photos/seed/post5/800/500",
    imageAlt: "Laptop with a task board on screen",
    isFeatured: false,
  isPopular: true,
    rate: 4.6
  },
  {
    id: "6",
    title: "Tech basics: what is an API (without the buzzwords)",
    excerpt: "En lätt förklaring av API med ett konkret exempel.",
    content:
      "Tänk att du beställer mat.\n\n" +
      "Du (frontend) pratar inte direkt med köket (databasen). Du pratar med servitören (API).\n\n" +
      "API:et tar emot din beställning (request), pratar med köket, och kommer tillbaka med mat (response).\n\n" +
      "Ett exempel:\n\n" +
      "GET /posts → ger en lista av inlägg.\n" +
      "GET /posts/3 → ger inlägg med id 3.\n\n" +
      "Det viktigaste: API är ett kontrakt. Om kontraktet är tydligt blir både frontend och backend enklare.",
    author: "Maya",
    date: "2026-01-05",
    category: "Tech",
    image: "https://picsum.photos/seed/post6/800/500",
    imageAlt: "Diagram showing client and server communication",
    isFeatured: false,
  isPopular: true,
    rate: 4.9
  },
  {
    id: "7",
    title: "Debugging mindset: fix bugs faster",
    excerpt: "En metodisk process som gör felsökning mycket enklare.",
    content:
      "När något inte funkar – stressa inte. Jobba metodiskt.\n\n" +
      "1) Reproducera felet: kan du få det att hända varje gång?\n\n" +
      "2) Läs felmeddelandet: vad säger det exakt? vilken rad? vilken fil?\n\n" +
      "3) Isolera: kommentera bort, testa en del i taget.\n\n" +
      "4) Logga smart: logga inputs och outputs där du misstänker felet.\n\n" +
      "5) Ändra en sak åt gången. Annars vet du inte vad som löste det.\n\n" +
      "Ett bra mål: kunna beskriva felet i en mening. När du kan det – är du nära lösningen.",
    author: "Omar",
    date: "2026-01-04",
    category: "Tech",
    image: "https://picsum.photos/seed/post7/800/500",
    imageAlt: "Code editor with highlighted error",
    isFeatured: true,
  isPopular: false,
    rate: 3.3
  },
  {
    id: "8",
    title: "Weekend guide: calm activities around campus",
    excerpt: "Små saker du kan göra för att ladda om utan att bli trött.",
    content:
      "Helgen är inte bara för att “hinna ikapp”. Den är för att återhämta sig.\n\n" +
      "• Ta en promenad och lämna mobilen i fickan 20 minuter.\n\n" +
      "• Gör en liten reset: städa skrivbordet, fixa en enkel to-do för måndag.\n\n" +
      "• Träffa en vän: kort fika kan göra mer än en hel dags scroll.\n\n" +
      "• Förbered en enkel lunchlåda – framtida du kommer tacka dig.\n\n" +
      "Om du måste plugga: gör det i 60–90 minuter och avsluta med något som känns bra.",
    author: "Elin",
    date: "2026-01-03",
    category: "Events",
    image: "https://picsum.photos/seed/post8/800/500",
    imageAlt: "A microphone on a small stage",
    isFeatured: true,
  isPopular: false,
    rate: 4.0
  }
];
export const recentPosts = posts.slice(0, 3);
export const popularPosts = [posts[7], posts[5], posts[2]];
