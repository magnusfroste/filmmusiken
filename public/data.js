/* Filmmusiken – data. Musikens betydelse i film och spel, musik åk 7–9
   (Lgr22 MU.7-9.3.2 och MU.7-9.3.3). 15 uppgifter i tre nivåer.
   All text som appen säger står här, så mp3.py kan spela in exakt samma meningar. */
(function () {
  var NIVAER = [
    { intro: "Nivå ett. Filmens ljudspår. Titta på bilden och välj rätt svar." },
    { intro: "Nivå två. Hur musiken styr känslan. Vilket musikval passar scenen?" },
    { intro: "Nivå tre. Spel, reklam och rättigheter. Vad är musikens uppgift?" }
  ];

  var U = [
    { niva: 1, ritning: "ledmotiv",
      fraga: "Samma melodi hörs varje gång hjälten kommer in i bild. Vad kallas en sådan melodi?",
      alt: ["Ett ledmotiv", "En jingel", "En paus"], r: 0,
      forklaring: "Ett ledmotiv är en melodi som hör ihop med en person, en plats eller en sak. När melodin kommer tillbaka vet publiken vem som är på väg, redan innan figuren syns." },
    { niva: 1, ritning: "duk",
      fraga: "Musiken spelar medan två personer pratar, men de hör den inte själva. Vad kallas sådan musik?",
      alt: ["Underläggsmusik", "Musik i bilden", "Ett ljudspår utan musik"], r: 0,
      forklaring: "Underläggsmusik, eller filmmusik, hör bara publiken. Den ligger under bilden och berättar hur scenen ska kännas, utan att personerna i filmen märker den." },
    { niva: 1, ritning: "radio",
      fraga: "Någon i filmen sätter på radion och musiken hörs ur högtalaren. Vad kallas musik som karaktärerna själva hör?",
      alt: ["Musik i bilden", "Underläggsmusik", "Ledmotiv"], r: 0,
      forklaring: "Musik som finns inne i filmens värld kallas musik i bilden, på engelska source music. Radion, festen och konserten i filmen hörs av både personerna och publiken." },
    { niva: 1, ritning: "tystnad",
      fraga: "All musik tystnar strax innan något otäckt händer. Varför väljer filmskaparna tystnad?",
      alt: ["Tystnaden gör spänningen starkare", "Det blev fel i inspelningen", "Musiken tar slut av misstag"], r: 0,
      forklaring: "Tystnad är ett medvetet grepp. När musiken försvinner blir rummet tomt och publiken lyssnar extra noga, så chocken som kommer känns starkare." },
    { niva: 1, ritning: "stinger",
      fraga: "Ett kort och högt ackord slår till precis när monstret dyker upp. Vad kallas det?",
      alt: ["En stinger", "En loop", "En jingel"], r: 0,
      forklaring: "En stinger är ett kort, hårt ljud som slår till vid en plötslig händelse. Den är byggd för att skrämma och sitter ofta ihop med klippet till monstret." },

    { niva: 2, ritning: "dur",
      fraga: "Scenen ska kännas glad och ljus. Vilket musikval brukar passa bäst?",
      alt: ["Dur och ett livligt tempo", "Moll och mycket låg ton", "Bara tystnad"], r: 0,
      forklaring: "Dur brukar uppfattas som ljusare och gladare än moll, och ett livligt tempo känns piggt. Tillsammans ger de scenen en positiv känsla." },
    { niva: 2, ritning: "moll",
      fraga: "Någon har förlorat en vän och scenen ska kännas sorglig. Vilket musikval ligger närmast?",
      alt: ["Långsam mollmelodi", "Snabb durmelodi med trummor", "Ett pling i taget"], r: 0,
      forklaring: "Långsam mollmelodi med få instrument brukar uppfattas som sorgsen. Musiken tar plats och låter känslan få tid, i stället för att skynda vidare." },
    { niva: 2, ritning: "jakt",
      fraga: "En biljakt ska kännas stressig. Vad gör musiken mest spännande?",
      alt: ["Snabbt tempo och täta trummor", "Långa toner på orgel", "En lugn visa med gitarr"], r: 0,
      forklaring: "Snabbt tempo, täta trummor och korta toner driver på känslan av jakt. Musiken andas i samma takt som klippningen och gör att publiken inte hinner varva ner." },
    { niva: 2, ritning: "strangar",
      fraga: "En mörk källare ska kännas obehaglig. Vilket ljud skrämmer mest?",
      alt: ["Låga, långa stråkar", "En ljus flöjt med snabb melodi", "Ett glatt pianoackord"], r: 0,
      forklaring: "Låga, långa stråkar ligger nära mörka röster och skapar en dov klang. När tonen hålls kvar länge blir lyssnaren osäker på vad som ska hända, och det känns obehagligt." },
    { niva: 2, ritning: "kontrast",
      fraga: "Glad musik spelas till en obehaglig scen. Vad blir effekten?",
      alt: ["Kontrasten gör scenen ännu obehagligare", "Scenen blir helt ofarlig", "Musiken hörs inte alls"], r: 0,
      forklaring: "När musiken och bilden inte stämmer skapas en kontrast. Publiken känner att något är fel, och den obehagliga scenen blir starkare än om musiken också hade varit otäck." },

    { niva: 3, ritning: "lager",
      fraga: "I ett spel får musiken fler instrument och blir starkare när fienden närmar sig. Vad kallas det?",
      alt: ["Adaptiv musik i lager", "En stinger", "Musik i bilden"], r: 0,
      forklaring: "Adaptiv musik är byggd i lager som startar och stannar efter vad som händer i spelet. Musiken ändras alltså medan du spelar, i stället för att bytas ut helt." },
    { niva: 3, ritning: "loop",
      fraga: "Samma korta musikslinga spelas om och om igen i ett spel. Vad kallas det?",
      alt: ["En loop", "Ett ledmotiv", "En konsert"], r: 0,
      forklaring: "En loop är en kort musikslinga som upprepas utan slut. I spel kan en loop spelas hur länge som helst, och spelet byter eller staplar lager när något nytt händer." },
    { niva: 3, ritning: "pling",
      fraga: "I spelet hörs ett pling när du hittar en skatt. Vad är ljudet till för?",
      alt: ["Att ge spelaren information", "Att göra spelet tystare", "Att spara spelet"], r: 0,
      forklaring: "Ljud i spel är information. Plingar, steg och musik berättar vad som händer på skärmen, även när spelaren tittar någon annanstans, och hjälper till att fatta snabbare beslut." },
    { niva: 3, ritning: "jingel",
      fraga: "En kort melodi gör att du känner igen ett märke i reklam. Vad kallas den?",
      alt: ["En jingel", "En stinger", "Ett ledmotiv"], r: 0,
      forklaring: "En jingel är en kort melodi som hör ihop med ett märke eller en produkt. Den ska fastna i minnet, så att du känner igen märket nästa gång du hör den." },
    { niva: 3, ritning: "rattigheter",
      fraga: "Du vill använda en känd låt i din egen film. Vad måste du göra först?",
      alt: ["Fråga den som äger rättigheterna", "Bara ladda ner låten", "Spela in den från radion"], r: 0,
      forklaring: "Musik är skyddad av upphovsrätt. Den som har skrivit och spelat in låten äger rättigheterna, och du behöver tillstånd innan du använder den i en film som andra ska se." }
  ];

  window.FM = {
    UPPGIFTER: U,
    NIVAER: NIVAER,
    RATT: "Rätt!",
    FEL1: "Nästan. Tänk på vad musiken ska göra med publiken och prova igen.",
    FEL2: "Inte riktigt. Rätt svar pulserar nu.",
    NIVA_KLAR: "Snyggt! Nu går vi vidare till nästa nivå.",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du kan hur musik berättar i film och spel."
  };
})();
