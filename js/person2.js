// Variabler
let allaProjekt = [];

// Element
const sokprojekt = document.getElementById("sokprojekt");
const sortering = document.getElementById("sortering");
const projektlista = document.getElementById("projektlista");
const projektstatus = document.getElementById("projektstatus");

// Hämta asynkront
function hamtaProjekt() {
    axios.get("json/person2.json")
        .then(function (svar) {
            allaProjekt = svar.data;
            filtreraProjekt();
        })
        // Felhantering
        .catch(function (fel) {
            console.error(fel);
            if (projektstatus) {
                projektstatus.textContent = "Det gick inte att hämta projekten.";
            }
        });
}

function filtreraProjekt() {
    // Sökning
    const soktext = sokprojekt.value.toLowerCase().trim();

    // Filtrering
    let visade = allaProjekt.filter(function (ettProjekt) {
        return ettProjekt.titel.toLowerCase().includes(soktext);
    });

    // Sortering
    visade.sort(function (a, b) {
        return a.titel.localeCompare(b.titel, "sv");
    });

    // Fallande
    if (sortering.value === "fallande") {
        visade.reverse();
    }

    // Tömning
    projektlista.innerHTML = "";

    // Inga träffar
    if (visade.length === 0) {
        projektstatus.textContent = "Inga projekt matchar din sökning.";
        return;
    } else {
        projektstatus.textContent = "";
    }

    // Skapa kort
    for (const ettProjekt of visade) {
        const kort = document.createElement("article");
        kort.classList.add("projekt-kort");

        const rubrik = document.createElement("h3");
        rubrik.textContent = ettProjekt.titel;

        const kund = document.createElement("p");
        kund.textContent = "Kund: " + ettProjekt.kund;

        const beskrivning = document.createElement("p");
        beskrivning.textContent = ettProjekt.beskrivning;

        const resultat = document.createElement("p");
        resultat.textContent = "Resultat: " + ettProjekt.resultat;

        // Placering
        kort.appendChild(rubrik);
        kort.appendChild(kund);
        kort.appendChild(beskrivning);
        kort.appendChild(resultat);
        projektlista.appendChild(kort);
    }

    // Startkontroll
    visaKortVidScroll();
}

// Scrolleffekt
function visaKortVidScroll() {
    const allaKort = document.querySelectorAll(".projekt-kort");

    for (const kort of allaKort) {
        // Avstånd
        const kortetsTopp = kort.getBoundingClientRect().top;

        // Synlighet
        if (kortetsTopp < window.innerHeight - 100) {
            kort.classList.add("synlig");
        } else {
            kort.classList.remove("synlig");
        }
    }
}

// Händelser
window.addEventListener("scroll", visaKortVidScroll);
sokprojekt.addEventListener("input", filtreraProjekt);
sortering.addEventListener("change", filtreraProjekt);

// Bildlista med sökvägar
const bilder = [
    "bilder/calle/skor.png",
    "bilder/calle/fotbollar.png",
    "bilder/calle/handskar.png"
];

// Index
let aktuellIndex = 0;

// Bildspelselement
const bildspelBild = document.getElementById("bildspel-bild");
const knappForra = document.getElementById("knapp-forra");
const knappNasta = document.getElementById("knapp-nasta");

// Visa bild, sätter src till aktuellIndex
function visaBild() {
    bildspelBild.src = bilder[aktuellIndex];
}

// Föregående
knappForra.addEventListener("click", function () {
    aktuellIndex--;
    if (aktuellIndex < 0) {
        aktuellIndex = bilder.length - 1;
    }
    visaBild();
});

// Nästa
knappNasta.addEventListener("click", function () {
    aktuellIndex++;
    if (aktuellIndex >= bilder.length) {
        aktuellIndex = 0;
    }
    visaBild();
});

// Start
visaBild();
hamtaProjekt();