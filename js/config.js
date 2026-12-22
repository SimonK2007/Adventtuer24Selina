/**
 * ADVENT_CONFIG - Zentrale Konfiguration für das 24. Türchen
 * Alle Texte, Bilder, Gutscheine, Quizfragen und Notfall-Inhalte
 * können hier angepasst und erweitert werden.
 */

window.ADVENT_CONFIG = {
  meta: {
    doorNumber: 24,
    year: "2026",
    title: "Türchen 24 • Das große Finale",
    subtitle: "Unser persönliches Erinnerungsbuch",
    recipientName: "Mein Schatz",
    senderName: "Dein Simon"
  },

  // Zeitschloss bis 24. Dezember 00:00 Uhr (mit geheimem Codewort)
  timeLock: {
    enabled: true,
    unlockDate: "2026-12-24T00:00:00",
    secretCode: "Selina",
    sealedBadge: "Türchen 24 • Noch versiegelt",
    sealedTitle: "Psst... noch ein kleines Geheimnis",
    sealedSubtitle: "Dieses besondere Türchen öffnet sich erst an Heiligabend um 00:00 Uhr.",
    sealedQuote: "„Vorfreude ist die schönste Freude.“ ✨"
  },

  // Buch-Umschlag & Schloss (Vor dem Öffnen)
  book: {
    coverTitle: "24",
    coverSubtitle: "Unser Erinnerungsbuch",
    coverDedication: "Für das wundervollste Mädchen der Welt",
    lockHint: "Halte deinen Finger auf das Herz, um das Buch zu öffnen ❤️",
    scanSuccessText: "Schloss geöffnet! Willkommen in unserem Buch ✨",
    tableDecorations: {
      coffeeNote: "Für die beste Freundin der Welt ☕",
      dateBadge: "Heiligabend • 24.12."
    }
  },

  // Der persönliche Liebesbrief (Seite 1 im Buch)
  letter: {
    date: "Heiligabend, 24. Dezember",
    greeting: "Mein geliebter Schatz,",
    paragraphs: [
      "es san bisher ned nur 23 Türchen vergangen sondern bereits 2 Jahre und 4 Monate, also fast 900 Tage seitdem wir zom kema san. Des woan für mi de schönsten, lustigsten aber a anstrengendsten Momente in mein und vermutlich a in dein Leben. Ohne di wäre es einfoch fad gwen in de letzten Jahre und dafür wü i DANKE song mit diesem letzten Türchen, welches du natürlich ned nur heute öffnen konnst sondern immer wenn du wüst. ",
      "I hob da wie in an Bilderbuch de schönsten Momente und Bilder de i in meiner Galerie gfundn hob zusammengestellt. Do hob i da hinter jeden 'Album' a kleine Notiz hinterlassen, de du dir oschaun konnst, wennst auf des Kärtchen klickst. Owa wos soidst scho mit nur an Bilderbuch ofonga? Deshoib hob i da a a Seite gmocht, bei dem i dir a Gutscheinheft hin gmocht hob für des du Gutscheine freischalten konnst, welche du nutzen konnst, wennst das brauchst oder dir grod danoch is. Fois uns moi fad is hob i a nu an kleinen Dategenerator gmocht wos owa ned hoast, dass ma olle drei Sochn mochn muas. 😅 Dass dei Hirn ned unterfordert is hob i da a nu a kleines Quiz gmocht. Übrigens - wenns dir moi schlecht geht oder so, konnst du de letzte Seite auf mochn - vielleicht mochts de besser. ",
      "Jetzt schau dir dei letztes Türchen in ruah o wei es gibt fü zu entdecken. I hob di gonz lieb Maus - für den Rest unseres Lebens❤️ I gfrei mi scho wenn i di seg."
    ],
    closing: "In Liebe,",
    signature: "Dein Simon",
    ps: "P.S.: Mir han beim erstellen scho fost de Tränen kema😅"
  },

  // Polaroids aufgeteilt auf 2 Seiten (Erinnerungen Teil 1 & Teil 2)
  // Tipp: Jedes Polaroid kann unter `photos` mehrere Bilder (z.B. { src: "assets/bild1.jpg" } oder { emoji: "🌅" }) enthalten!
  polaroidsPart1: [
    {
      id: "pol-1",
      title: "Unsere schönsten Sonnenuntergänge",
      date: "Sommer-Abende",
      tapeColor: "rose",
      rotation: -2,
      frontEmoji: "🌅",
      photos: [
        { src: "assets/IMG_8872.jpeg", caption: "Fotoshooting in Greifing" },
        { src: "assets/IMG20260902200047.jpg", caption: "Fotoshooting Selina in Kroatien" },
        { src: "assets/IMG20260902200113.jpg", caption: "bissl windig do" }
      ],
      frontCaption: "Der Himmel stand in Flammen – und du warst das schönste daran.",
      backNote: "Woast das nu? Wir wollten unbedingt Fotos mochn owa hom ned gwusst wo... don san ma einfoch noch Greifing und es han super Bilder woan. Don woan ma des Joa in Kroatien und hom so einen schönen Sonnenuntergang für uns beide ghobt.",
      secretEggClue: false
    },
    {
      id: "pol-2",
      title: "Taufe Annalena",
      date: "Samstag, 17.05.2025",
      tapeColor: "gold",
      rotation: 1.5,
      frontEmoji: "⛪",
      photos: [
        { src: "assets/IMG_4280.jpg", caption: "Tor Kirche Münsteuer" },
        { src: "assets/IMG_4370.jpg", caption: "Beim Wirt mit da Annalena" },
        { src: "assets/IMG_20260723_225533.jpg", caption: "Selina holen mit Andreas" },
        { src: "assets/IMG-20251107-WA0004.jpg", caption: "Wie is des Mama zu sein?" }
      ],
      frontCaption: "Annalena, Münsteuer und mehr",
      backNote: "Des woa a Tag der mir echt sche in Erinnerung geblieben ist. Wir woan beide fesch zomgricht, es hod wos guads zum essen geben und es san schöne Fotos gmocht woan. Drum hob i de do eina do. Und jo i woas, des midn Andreas woa nd an dem Tag owa mir gfoid des Foto und es hod fia mi do guad dazua passt. Und natürlich muss des wo du Annalena im Arm host a dazua.",
      backDate: "14. Mai",
      secretEggClue: false
    },
    {
      id: "pol-3",
      title: "Ballabend",
      date: "Samstagabend",
      tapeColor: "mint",
      rotation: -1.5,
      frontEmoji: "💃",
      photos: [
        { src: "assets/IMG_20260723_224001.jpg", caption: "Tanzen wie die Profis" },
        { src: "assets/DSCF7828.jpg", caption: "Typisch hoid" },
        { src: "assets/DSCF8004.jpg", caption: "davor scho moi vor meine leid so geküsst?" },
        { src: "assets/DSCF8000.jpg", caption: "do woitsd wohl ned" },
      ],
      frontCaption: "Mehr Schein als sein... aber trotzdem wunderschön",
      backNote: "Mir is zwoa bewusst, dass der Ball ned so perfekt woa wie a sein sollte aber i hob den mit dir erlebt und i hob mid dir getanzt, wos des gonze scho um vieles besser gmocht hod. Des is a der Grund wieso i de Fotos (wos ned so gelungen san) do eina do hob - i erinner mi einfoch gern zurück an den Abend und i hoff du duast des a.",
      backDate: "29. November 2025",
      secretEggClue: true // Easter Egg trigger #3
    }
  ],

  polaroidsPart2: [
    {
      id: "pol-4",
      title: "bissl blödln",
      date: "🤷‍♂️",
      tapeColor: "floral",
      rotation: 2,
      frontEmoji: "🤪",
      photos: [
        { src: "assets/IMG-20260717-WA0006.jpg", caption: "wos hods?" },
        { src: "assets/IMG20260619194616.jpg", caption: "foi gas" },
        { src: "assets/IMG20260619194619.jpg", caption: "schnellllleeerrrr" },
        { src: "assets/IMG-20261001-WA0001.jpg", caption: "perfekte musiband" }
      ],
      frontCaption: "Derf jo a moi lustig sei",
      backNote: "Bissl blödln ghead hoid a moi dazu oda? de Fotos schaun aus ois hätten wir do a gscheide gaudi ghobt und des gfoid ma so daran, i find des imma super won wir beide an spaß an dem hom wos ma in dem moment mochn.",
      backDate: "irgendwon hoid",
      secretEggClue: false
    },
    {
      id: "pol-5",
      title: "Mit dir is da Urlaub am besten",
      date: "",
      tapeColor: "rose",
      rotation: -2,
      frontEmoji: "🏖️",
      photos: [
        { src: "assets/IMG-20250827-WA0012.jpg", caption: "mitten am Neusiedlersee" },
        { src: "assets/IMG-20250827-WA0140.jpg", caption: "Pado Shopping Centre" },
        { src: "assets/IMG20260831161052.jpg", caption: "wo woa des numoi?" },
        { src: "assets/IMG20260831161108.jpg", caption: "hübsch - sogoa mit Sonnenuntergang" },
        { src: "assets/IMG20260903222743_BURST002_88695797.jpg", caption: "dancer Nr. 1" },
        { src: "assets/IMG20260903222834_BURST018_88695808.jpg", caption: "fesches lachen" },
        { src: "assets/IMG20260903222834_BURST019_88695808.jpg", caption: "wos i do wohl gedacht hob" },
        { src: "assets/IMG20260903223438.jpg", caption: "wos daschreckt denn di do so?" },
        { src: "assets/IMG20260903223447.jpg", caption: "fost perfekt des Foto" },
        { src: "assets/IMG20260903223630.jpg", caption: "bissl fü Licht - ups" },
        { src: "assets/IMG20260903223732.jpg", caption: "outfitcheeeckkk" },
        { src: "assets/IMG20260903222834_BURST009_88695807.jpg", caption: "guada Versuch" },
        { src: "assets/IMG-20261122-WA0000.jpg", caption: "Des nenn i moi Pflanzenkunde" },
        { src: "assets/IMG-20261122-WA0001.jpg", caption: "sogoa bei Grün gonga" },
        { src: "assets/IMG-20261122-WA0002.jpg", caption: "i glaub do hom ma scho bissl wos drunga ghobt" },
        { src: "assets/IMG-20261122-WA0003.jpg", caption: "maximal motiviert" }
      ],
      frontCaption: "Vom Burgenland bis nach Kroatien - mit dir einfach am besten",
      backNote: "Egal ob in Österreich oder in Kroatien, mit dir hob i einfoch de schönsten Urlaube ghobt an de i mi immer wieder erinnere. Des is a da Grund wieso do so fü Fotos san - i hob mi einfoch ned entscheiden kina woiche i wü wei i olle super find. In Kroatien hod mir des Fotoshooting echt fü Spaß gmocht, weils einfoch ned perfekt sei miasn hod - des hods perfekt gmocht. Danke für de schönen Urlaube",
      backDate: "",
      secretEggClue: false
    },
    {
      id: "pol-6",
      title: "andere schöne Schnappschüsse",
      date: "",
      tapeColor: "gold",
      rotation: 1.5,
      frontEmoji: "😌",
      photos: [
        { src: "assets/IMG_20251018_141256.jpg", caption: "irgendwie a cooles Foto" },
        { src: "assets/IMG20261127191309.jpg", caption: "woa zwoa schwa is owa wos woan" },
        { src: "assets/Snapchat-812783582.jpg", caption: "hob di festgehalten dasd ned owefoist 😅" },
        { src: "assets/Snapchat-1403143157.jpg", caption: "is scho länger her moa i" },
        { src: "assets/Snapchat-1446536599.jpg", caption: "poah, des woa a Abend" }
      ],
      frontCaption: "Dahoam, Weihnachtsmarkt und am See - san a ois schöne Erinnerungen",
      backNote: "Wir bringen einfoch imma schöne Fotos zom won ma woin. Dahoam und am Weihnachtsmarkt - wir woitn nd unbedingt a schönes Foto und wir woitn a schönes Foto ... Es san owa beides schöne Fotos woan. Somit schoffns wir beide einfoch immer guade Fotos zu mochn - a won mas am Anfang ned immer glauben. Des woan jetzt nu so boa Fotos de i sche bzw lustig gfundn hob und de dazuamiasn hom.",
      backDate: "",
      secretEggClue: false
    }
  ],

  // Gutscheine zum Einlösen (Smartphone-optimierte Tickets)
  vouchers: [
    {
      id: "gutschein-1",
      title: "Frühstück im Bett Deluxe",
      icon: "🥐",
      category: "Verwöhnen",
      description: "Frisches vom Bäcker, Orangensaft, Obst und mehr einfoch von mir zu dir ans Bett (oder zur Sof).",
      validUntil: "Unbegrenzt gültig",
      badge: "Klassiker"
    },
    {
      id: "gutschein-2",
      title: "30 Min. Verwöhn-Massage",
      icon: "🕯️",
      category: "Entspannung",
      description: "Entspannende Rücken-, Nacken- oder Fußmassage mit Duftöl und deiner Wunsch-Playlist.",
      validUntil: "Unbegrenzt gültig",
      badge: "Bestseller"
    },
    {
      id: "gutschein-3",
      title: "Chefkoch-Abendessen",
      icon: "👩‍🍳",
      category: "Kulinarisch",
      description: "Ein 3-Gänge-Menü deiner Wahl, von mir frisch gekocht, serviert mit Liebe und anschließendem Spüldienst meinerseits.",
      validUntil: "Unbegrenzt gültig",
      badge: "Gourmet"
    },
    {
      id: "gutschein-4",
      title: "Wunschfilm ohne Meckern",
      icon: "🍿",
      category: "Gemütlichkeit",
      description: "Du wählst den Film – egal wie kitschig, dramatisch oder long – und i schau aufmerksam mit, kuschel mit dir und bring Snacks.",
      validUntil: "Unbegrenzt gültig",
      badge: "Romantik"
    },
    {
      id: "gutschein-5",
      title: "Der 'Ich hab Recht'-Joker",
      icon: "👑",
      category: "Spezial",
      description: "Einmalig einlösbar in jeda harmlosen Diskussion. Soboid du den Gutschein zoagst, gib i mi bedingungslos geschlagen!",
      validUntil: "Einmalig einsetzbar",
      badge: "Superkraft"
    }
  ],

  // =========================================================================
  // Date-Night-Generator: Riesige Auswahl für Simon zum Auswählen & Anpassen!
  // =========================================================================
  dateNightGenerator: {
    title: "Unser nächstes Date",
    subtitle: "Lass das Schicksal entscheiden oder mixe eure perfekte Date-Night!",

    // 24 liebevolle Aktivitäten
    activities: [
      { id: "a1", text: "Sternenhimmel gucken mit Thermoskanne & Kuscheldecke", emoji: "✨" },
      { id: "a2", text: "Eine riesige Höhle aus Kissen & Decken im Wohnzimmer bauen", emoji: "⛺" },
      { id: "a3", text: "Gemeinsam ein völlig neues Rezept kochen & probieren", emoji: "🍳" },
      { id: "a4", text: "Nachtspaziergang mit Taschenlampe & leckeren Getränken", emoji: "🌙" },
      { id: "a5", text: "Heimkino-Marathon mit allen deinen Lieblingsfilmen", emoji: "🎬" },
      { id: "a6", text: "Atelier-Abend: Malen, Zeichnen oder Töpfern bei einem Glas Wein", emoji: "🎨" },
      { id: "a7", text: "Spa-Abend zu Hause mit Gesichtsmasken & Kerzen", emoji: "🛁" },
      { id: "a8", text: "Karaoke-Duell im Wohnzimmer zu unseren Lieblingssongs", emoji: "🎤" },
      { id: "a9", text: "Sonnenaufgangs-Frühstück an unserem Lieblingsort", emoji: "🌅" },
      { id: "a10", text: "Spieleabend Deluxe: Uno, Kniffel & alte Brettspiele", emoji: "🎲" },
      { id: "a11", text: "Blind Tasting: Wir füttern uns gegenseitig mit verbundenen Augen", emoji: "🙈" },
      { id: "a12", text: "Foto-Safari: Ein Spaziergang mit Einwegkamera durch die Stadt", emoji: "📸" },
      { id: "a13", text: "Eislaufen Hand in Hand mit anschließenden heißen Waffeln", emoji: "⛸️" },
      { id: "a14", text: "Switchabend: Von Marioparty bis Super Smash Bros ist alles möglich", emoji: "🪐" },
      { id: "a15", text: "Zusammen ein Fotoalbum oder Scrapbook basteln", emoji: "✂️" },
      { id: "a16", text: "Late-Night-Drive mit lauter Lieblingsmusik & Stadtlichtern", emoji: "🚗" },
      { id: "a17", text: "Bücher-Date: In die Buchhandlung gehen und ein Buch füreinander aussuchen", emoji: "📚" },
      { id: "a18", text: "Indoor-Picknick auf dem weichen Wohnzimmer-Teppich", emoji: "🧺" },
      { id: "a19", text: "Koch-Duell: Wer kocht das bessere Gericht mit den vorhandenen Zutaten in kurzer Zeit?", emoji: "🧁" },
      { id: "a20", text: "Social media durchscrollen und dahinschweifen lassen", emoji: "📱" },
      { id: "a21", text: "Ausflug in die Therme", emoji: "🌊" },
      { id: "a22", text: "Escape-Room zu zweit lösen (zu Hause oder unterwegs)", emoji: "🔍" },
      { id: "a23", text: "Einen Sonnenuntergang mit Musik auf den Ohren genießen", emoji: "🌇" },
      { id: "a24", text: "Geheimer Wunsch-Abend: Du darfst alles bestimmen!", emoji: "💖" }
    ],

    // 18 köstliche Genüsse
    food: [
      { id: "f1", text: "Selbstgemachte Pizza mit deinen Lieblingszutaten belegt", emoji: "🍕" },
      { id: "f2", text: "Sushi-Platte Deluxe mit frischem Lachs & Edamame", emoji: "🍣" },
      { id: "f3", text: "Gemütliches Käsefondue oder Raclette-Schmaus", emoji: "🧀" },
      { id: "f4", text: "Klassische italienische Pasta mit Bergen von Parmesan", emoji: "🍝" },
      { id: "f5", text: "Fluffige Waffeln mit heißen Kirschen & Vanilleeis", emoji: "🧇" },
      { id: "f6", text: "Tapas-Variation mit knusprigem Baguette, Dips & Oliven", emoji: "🥖" },
      { id: "f7", text: "Süßes Schokofondue mit Erdbeeren, Bananen & Marshmallows", emoji: "🍓" },
      { id: "f8", text: "Selbstgemachte Smash-Burger mit knusprigen Süßkartoffelpommes", emoji: "🍔" },
      { id: "f9", text: "Mexikanische Tacos & Nachos mit viel Guacamole", emoji: "🌮" },
      { id: "f10", text: "Crêpes-Station mit Nutella, Zimt & Zucker", emoji: "🥞" },
      { id: "f11", text: "Wärmende Ramen-Suppe mit weichem Ei & Frühlingszwiebeln", emoji: "🍜" },
      { id: "f12", text: "Edle Käse- & Weintrauben-Platte mit Nüssen", emoji: "🍇" },
      { id: "f13", text: "Zusammen Süßes backen und direkt warm vom Blech naschen", emoji: "🍪" },
      { id: "f14", text: "Knuspriges Popcorn (süß & salzig gemischt!)", emoji: "🍿" },
      { id: "f15", text: "Exotisches Thai-Curry mit cremigem Kokosreis", emoji: "🍛" },
      { id: "f16", text: "Eisbecher-Kreation mit bunten Streuseln & Karamell", emoji: "🍨" },
      { id: "f17", text: "Warmes Bagel-Sandwich mit Räucherlachs & Frischkäse", emoji: "🥯" },
      { id: "f18", text: "Lieblings-Takeaway von unserem Stammlokal gemütlich im Bett", emoji: "🥡" }
    ],

    // 12 Stimmungen & Outfits
    vibes: [
      { id: "v1", text: "Kuscheliger Pyjama, oversized Hoodie & flauschige Wollsocken", emoji: "🧸" },
      { id: "v2", text: "Schick anziehen wie zu unserem ersten großen Date", emoji: "👗" },
      { id: "v3", text: "Nur Kerzenschein, Lichterketten & leise Jazz-Klänge", emoji: "🕯️" },
      { id: "v4", text: "Lagerfeuer-Atmosphäre (auch virtuell auf dem TV-Bildschirm)", emoji: "🔥" },
      { id: "v5", text: "Retro-Nostalgie mit 90er- und 2000er-Lieblingshits", emoji: "📻" },
      { id: "v6", text: "Akustik-Gitarren & sanfte Wohlfühl-Playlist", emoji: "🎸" },
      { id: "v7", text: "Gemütlicher Hoodie-Look & Duftkerze Vanille/Zimt", emoji: "🧣" },
      { id: "v8", text: "Black-Tie Vibe: Gläser klingen lassen wie im Luxushotel", emoji: "🥂" },
      { id: "v9", text: "Festival-Vibe: Lichterketten-Himmel & Partymusik", emoji: "🎉" },
      { id: "v10", text: "Völlige Ruhe: Handys aus, nur wir zwei und die Welt vergessen", emoji: "🤫" },
      { id: "v11", text: "Winter Wonderland mit Blick auf die Lichter der Stadt", emoji: "❄️" },
      { id: "v12", text: "Morning Glow: Sanftes Morgenlicht & Kuschelstimmung", emoji: "🌤️" }
    ]
  },

  // Unser Beziehungs-Quiz (Seite 6)
  quiz: {
    title: "Das Wir-zwei-Quiz",
    subtitle: "Kleine Erinnerungen an unsere gemeinsame Reise. Teste dein Gedächtnis!",
    questions: [
      {
        question: "Weißt du noch, wie wir uns kennengelernt haben?",
        options: [
          "Einfach zufällig auf Snapchat gefunden",
          "Ich habe Alex gefragt wer das ist und wollte deinen Snap",
          "Mal zufällig gesehen und nach deinem Snap gefragt",
          "Hab dich auf Insta angeschrieben"
        ],
        correctIndex: 1,
        explanation: "Wie du weißt es nima? I hob an Alex do noch dir gfrogt",
        sweetReaction: "Genau so war es! Hätt mi a gewundert wennst des nimma wüsstest"
      },
      {
        question: "Was hat das ganze mit uns richtig ins Rollen gebracht?",
        options: [
          "Unser Monatelanges Flirten",
          "Woodstock - wie wir uns in de Arme ghobt hom",
          "Freunde und Familie",
          "Irgendwie alle 3"
        ],
        correctIndex: 3,
        explanation: "Für mi und mei Erinnerung wäre des mit uns nix woan wenn es ned eine Kombi aus allem gewesen wäre owa jo host scho irgendwie recht",
        sweetReaction: "Jop, genau so denk i a - ohne der Kombi wäre es schwer"
      },
      {
        question: "Was tun wir meistens, wenn das Wetter draußen ungemütlich ist?",
        options: [
          "Im Bett chillen und fernsehen",
          "Ins Kino fahren und Film schauen",
          "Zimmer zusammenräumen und putzen",
          "raus gehen"
        ],
        correctIndex: 0,
        explanation: "Unser Schlechtwetter-Modus ist perfekt.",
        sweetReaction: "Richtig! Kuscheln, Wärme und Gemütlichkeit pur."
      },
      {
        question: "Wie viele Tage im Jahr liebe ich dich?",
        options: [
          "Nur an Feiertagen",
          "365 Tage pro Jahr (bzw. 366 in Schaltjahren) - sprich immer",
          "Nur wenn du es mir anschaffst",
          "Am Wochenende"
        ],
        correctIndex: 1,
        explanation: "Tja, i konn a nix dran ändern - und wü i a ned",
        sweetReaction: "Volltreffer!"
      }
    ],
    completionTitle: "Perfekt! Du bist echt guad",
    completionMessage: "Du bist mei Traumfrau, mei beste Freundin und mei große Liebe. Danke für alles!"
  },

  // Der Notfall-Knopf ("Ich vermisse dich" & Der Kuschelbär) (Seite 7)
  emergency: {
    title: "Der 'Ich vermisse dich'-Notfallknopf",
    subtitle: "Für graue Tage, Sehnsucht, Stress oder wenn du einfach sofort Liebe brauchst.",
    badge: "24/7 Kuschel-Garantie",
    phone: "+43 6706087706", // Hier eigene Telefonnummer eintragen
    phoneDisplay: "+43 6706087706",
    whatsappNumber: "436706087706", // WhatsApp-Nummer ohne führendes '+'
    whatsappMessage: "Notfall-Alarm aus dem 24. Türchen! I vermiss di und brauch Liebe und Aufmerksamkeit!!!❤️",
    comfortPhrases: [
      "Atme amoi gonz tief ein und aus. Du bist stark, wundervoll und i bin so stolz auf di.",
      "Moch deine Augen für 10 Sekunden zu und stell dir vor, wie i di ganz fest umarme.",
      "Egal wos heid passiert is: Du bist die beste Person der Welt und morgen wird a besserer Tag.",
      "I denk in dem Augenblick ganz fest an di. Du bist nie aloa.",
      "A virtueller Kuss auf dei Stirn is soeben eingetroffen! 💋",
      "Erinnerung: Dei Lächeln ist des Schönste auf da gonzn Welt. Verlier es ned!"
    ],
    sosList: [
      "1. Moch da dein Lieblingstee oder an Kakao ☕",
      "2. Kuschel di in dei weichste Deck 🛋️",
      "3. Klick unten auf den Button und schick ma sofort a Notfall-Nachricht 📱",
      "4. A Kuss und a Riesen-Umarmung sind schon aufm Weg zu dir!"
    ],
    bearMessage: "Gaaanz fest gedrückt! 🧸❤️ Ois wird gut, mein Schatz. Dei Simon denkt fest an dich!"
  }
};
