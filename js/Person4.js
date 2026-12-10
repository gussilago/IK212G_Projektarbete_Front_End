// PERSON4 | Kopplar profilens kontroller till HTML och lämnar layout och animationer åt Person4.css.
let projekt = [];

const projektlista = document.getElementById("projektlista");
const projektstatus = document.getElementById("projektstatus");
const sokfalt = document.getElementById("projektsok");
const kategorival = document.getElementById("projektkategori");
const sorteringsval = document.getElementById("projektsortering");
const aterstallKnapp = document.getElementById("aterstall-projektfilter");

// Hämtar projektens JSON med Axios och bygger listan när svaret kommer (JavaScript_v4).
// PROJEKTDATA | Axios hämtar data/Person4.json med titel, kund, kategori, årtal och projektbeskrivningar.
// Statistiklistan kan vara tom eller innehålla värde, enhet och etikett.
function hamtaProjekt() {
    const felmeddelande = "Projekten kunde inte läsas in. Ladda om sidan och försök igen.";

    if (typeof axios === "undefined") {
        projektstatus.textContent = felmeddelande;
        return;
    }

    axios.get("data/Person4.json")
        .then(function (svar) {
            projekt = svar.data;
            if (projekt.length === 0) {
                projektstatus.textContent = "Inga projekt att visa.";
                return;
            }

            uppdateraProjekt();
        })
        .catch(function (fel) {
            console.error("Kunde inte läsa in projekten", fel);
            projektstatus.textContent = felmeddelande;
        });
}

// FILTRERING OCH SORTERING | filter skapar listan som sort ändrar. Samma projektobjekt
// minns om detaljerna har öppnats när listan byggs om.
function uppdateraProjekt() {
    if (projekt.length === 0) {
        return;
    }

    // Bortse från stora bokstäver och mellanslag runt sökordet.
    let soktext = sokfalt.value;
    soktext = soktext.trim();
    soktext = soktext.toLowerCase();
    const kategori = kategorival.value;

    // filter() ger en ny lista så att sorteringen bevarar projektens ursprungliga ordning.
    const visadeProjekt = projekt.filter(function (post) {
        if (kategori !== "") {
            if (post.kategori !== kategori) {
                return false;
            }
        }

        let sokbarText = post.titel + " " + post.kund + " " + post.beskrivning;
        sokbarText = sokbarText + " " + post.kategori + " " + post.ar;
        sokbarText = sokbarText.toLowerCase();
        return sokbarText.includes(soktext);
    });

    // sort() ordnar den filtrerade listan genom att jämföra två projekt i taget.
    // Ett negativt resultat placerar det första projektet före det andra.
    // localeCompare() med "sv" jämför text enligt svensk bokstavsordning, även å, ä och ö.
    const sortering = sorteringsval.value;
    if (sortering === "titel-stigande") {
        visadeProjekt.sort(function (forsta, andra) {
            return forsta.titel.localeCompare(andra.titel, "sv");
        });
    } else if (sortering === "titel-fallande") {
        visadeProjekt.sort(function (forsta, andra) {
            return andra.titel.localeCompare(forsta.titel, "sv");
        });
    } else if (sortering === "kund") {
        visadeProjekt.sort(function (forsta, andra) {
            return forsta.kund.localeCompare(andra.kund, "sv");
        });
    } else if (sortering === "nyast") {
        visadeProjekt.sort(function (forsta, andra) {
            return andra.ar - forsta.ar;
        });
    }

    // Listan byggs om vid sökning, filtrering och sortering.
    projektlista.textContent = "";
    projektstatus.textContent = "Visar " + visadeProjekt.length + " av " + projekt.length + " projekt";
    if (visadeProjekt.length === 0) {
        projektstatus.textContent += ". Inga projekt matchar din sökning.";
    }
    visadeProjekt.forEach(function (post) {
        const kort = skapaProjektkort(post);
        projektlista.appendChild(kort);
    });
}

// Bygger ett kort för varje projekt med DOM-manipulering (JavaScript_v4).
// PROJEKTDETALJER | Bygger ett kort per projekt. Vid första klicket visar JavaScript detaljerna
// och lägger till klassen oppet som startar intoningen i Person4.css.
function skapaProjektkort(post) {
    const kort = document.createElement("article");
    kort.classList.add("tompa-projektkort");

    const metadata = document.createElement("p");
    metadata.classList.add("projekt-meta");
    metadata.textContent = post.kategori + " · " + post.ar;

    const rubrik = document.createElement("h3");
    rubrik.textContent = post.titel;

    const kund = document.createElement("p");
    kund.classList.add("projekt-kund");
    kund.textContent = "Kund: " + post.kund;

    const beskrivning = document.createElement("p");
    beskrivning.textContent = post.beskrivning;

    const detaljer = document.createElement("dl");
    detaljer.classList.add("projekt-detaljer");
    detaljer.id = "projektdetaljer-" + post.id;

    const uppdragRubrik = document.createElement("dt");
    uppdragRubrik.textContent = "Uppdrag";
    const uppdragText = document.createElement("dd");
    uppdragText.textContent = post.uppdrag;
    detaljer.appendChild(uppdragRubrik);
    detaljer.appendChild(uppdragText);

    const ansvarRubrik = document.createElement("dt");
    ansvarRubrik.textContent = "Ansvarsområden";
    const ansvarText = document.createElement("dd");
    ansvarText.textContent = post.ansvar;
    detaljer.appendChild(ansvarRubrik);
    detaljer.appendChild(ansvarText);

    const resultatRubrik = document.createElement("dt");
    resultatRubrik.textContent = "Resultat";
    const resultatText = document.createElement("dd");
    resultatText.textContent = post.resultat;
    detaljer.appendChild(resultatRubrik);
    detaljer.appendChild(resultatText);

    if (post.statistik) {
        if (post.statistik.length > 0) {
            skapaStatistik(post.statistik, resultatText);
        }
    }

    const knapp = document.createElement("button");
    knapp.type = "button";
    knapp.classList.add("btn");
    knapp.setAttribute("aria-controls", detaljer.id);

    // Återställ öppnade kort utan att spela intoningen igen efter filtrering eller sortering.
    if (post.oppet) {
        visaProjektdetaljer(knapp, detaljer);
    } else {
        detaljer.hidden = true;
        knapp.textContent = "Visa projektdetaljer";
        knapp.setAttribute("aria-expanded", "false");

        // Spara öppningen i projektet och starta CSS-animationen vid klick.
        knapp.addEventListener("click", function () {
            post.oppet = true;
            visaProjektdetaljer(knapp, detaljer);
            detaljer.classList.add("oppet");
        });
    }

    kort.appendChild(metadata);
    kort.appendChild(rubrik);
    kort.appendChild(kund);
    kort.appendChild(beskrivning);
    kort.appendChild(knapp);
    kort.appendChild(detaljer);
    return kort;
}

// Ett öppnat kort förblir öppet tills sidan laddas om.
function visaProjektdetaljer(knapp, detaljer) {
    detaljer.hidden = false;
    knapp.setAttribute("aria-expanded", "true");
    knapp.textContent = "Projektdetaljer visas";
    knapp.disabled = true;
}

// Lägger till nyckeltalen under projektets resultat.
function skapaStatistik(statistik, resultat) {
    const lista = document.createElement("ul");
    lista.classList.add("projekt-statistik");
    lista.setAttribute("role", "list");

    statistik.forEach(function (post) {
        const rad = document.createElement("li");
        const tal = document.createElement("span");
        const etikett = document.createElement("span");

        tal.classList.add("projekt-statistik-tal");
        if (post.enhet) {
            tal.textContent = post.varde + " " + post.enhet;
        } else {
            tal.textContent = post.varde;
        }
        etikett.classList.add("projekt-statistik-etikett");
        etikett.textContent = post.etikett;

        rad.appendChild(tal);
        rad.appendChild(document.createTextNode(" "));
        rad.appendChild(etikett);
        lista.appendChild(rad);
    });

    resultat.appendChild(lista);
}

// KONFETTI OCH MATCHKÄNSLA | Porträttets klicklyssnare anropar visaKonfetti.
// Biblioteket ritar konfettin. Profilskriptet ändrar själv stapelns bredd och procenttext.
let fotbollsfirande = 0;
const firandestapel = document.getElementById("firandestapel");
const firandetext = document.getElementById("firandetext");

// Porträttet startar Canvas Confetti (Ramverk.pptx) och fyller stapeln Matchkänsla.
function visaKonfetti() {
    if (typeof confetti === "function") {
        confetti();
    }

    // Stapeln ökar med 25 procentenheter per klick även om konfettibiblioteket saknas.
    if (fotbollsfirande < 100) {
        fotbollsfirande = fotbollsfirande + 25;
        firandestapel.style.width = fotbollsfirande + "%";
        firandetext.textContent = fotbollsfirande + " %";
    }
}

// BILDSPEL | Varje post innehåller sökväg, alt-text och bildtext. aktuellBild pekar på vald post.
const bilder = [
    {
        fil: "bilder/tompa/avspark-cup.png",
        alt: "Fotbollsturnering sedd ovanifrån med flera planer, lag och tält",
        bildtext: "Avspark Cup – regional fotbollsturnering för ungdomslag."
    },
    {
        fil: "bilder/tompa/hela-laktaren.png",
        alt: "Supportrar med gröna halsdukar följer en match från läktaren",
        bildtext: "Hela läktaren – en publikkampanj för att skapa engagemang kring lokal fotboll."
    },
    {
        fil: "bilder/tompa/fotbollsfesten.png",
        alt: "Besökare mellan utställartält och fotbollsaktiviteter",
        bildtext: "Fotbollsfesten – ett evenemang där föreningar, företag och fotbollsintresserade möts."
    },
    {
        fil: "bilder/tompa/klubbidentitet.png",
        alt: "Gröna matchtröjor, halsdukar och trycksaker med Sjövik Uniteds klubbmärke",
        bildtext: "Klubbidentitet 2026 – utveckling av en förenings visuella kommunikation."
    },
    {
        fil: "bilder/tompa/framtidens_fotboll.png",
        alt: "Barn i färgade västar övar med en fotboll tillsammans med två ledare",
        bildtext: "Framtidens Fotboll – en prova på-dag för barn och ungdomar."
    },
    {
        fil: "bilder/tompa/matchdagspartner.png",
        alt: "Besökare vid ett partnertält och en fotbollsaktivitet intill planen",
        bildtext: "Matchdagspartner – ett sponsorsamarbete med aktiviteter för matchpubliken."
    }
];

let aktuellBild = 0;
const bildspelsbild = document.getElementById("bildspelsbild");
const bildspelstext = document.getElementById("bildspelstext");
const bildraknare = document.getElementById("bildraknare");

// Uppdatera bild, alt-text, bildtext och räknare tillsammans.
function visaBild() {
    const bild = bilder[aktuellBild];
    bildspelsbild.src = bild.fil;
    bildspelsbild.alt = bild.alt;
    bildspelstext.textContent = bild.bildtext;
    const bildnummer = aktuellBild + 1;
    bildraknare.textContent = bildnummer + " / " + bilder.length;
}

// Bildspelet går runt i båda riktningarna.
function foregaendeBild() {
    aktuellBild--;
    if (aktuellBild < 0) {
        aktuellBild = bilder.length - 1;
    }
    visaBild();
}

function nastaBild() {
    aktuellBild++;
    if (aktuellBild === bilder.length) {
        aktuellBild = 0;
    }
    visaBild();
}

// Sökningen uppdaterar listan medan besökaren skriver.
sokfalt.addEventListener("input", uppdateraProjekt);
kategorival.addEventListener("change", uppdateraProjekt);
sorteringsval.addEventListener("change", uppdateraProjekt);
aterstallKnapp.addEventListener("click", function () {
    sokfalt.value = "";
    kategorival.value = "";
    sorteringsval.value = "standard";
    uppdateraProjekt();
});

const foregaendeKnapp = document.getElementById("foregaende-bild");
const nastaKnapp = document.getElementById("nasta-bild");
const portrattknapp = document.querySelector(".tompa-portrattknapp");

foregaendeKnapp.addEventListener("click", foregaendeBild);
nastaKnapp.addEventListener("click", nastaBild);
portrattknapp.addEventListener("click", visaKonfetti);

visaBild();
hamtaProjekt();
