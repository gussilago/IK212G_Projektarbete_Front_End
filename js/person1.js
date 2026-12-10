
let allaProjekt = [];

const sokprojekt = document.getElementById("sokprojekt");
const sortering = document.getElementById("sortering");
const projektlista = document.getElementById("projektlista");
const projektstatus = document.getElementById("projektstatus");


function hamtaProjekt() {

    sokprojekt.disabled = true;
    sortering.disabled = true;

    axios.get("json/person1.json")
        .then(function (svar) {

            allaProjekt = svar.data;

            sokprojekt.disabled = false;
            sortering.disabled = false;

            filtreraProjekt();

        })
        .catch(function (fel) {

            console.error(fel);

            projektstatus.textContent =
                "Det gick inte att hämta projekten.";

        });

}


function filtreraProjekt() {

    const soktext = sokprojekt.value.toLowerCase().trim();

    const visade = allaProjekt.filter(function (ettProjekt) {

        return ettProjekt.titel.toLowerCase().includes(soktext);

    });

    visade.sort(function (a, b) {

        return a.titel.localeCompare(b.titel, "sv");

    });

    if (sortering.value === "fallande") {

        visade.reverse();

    }

    visaProjekt(visade);

}


function visaProjekt(projekt) {

    projektlista.innerHTML = "";

    if (projekt.length === 0) {

        projektstatus.textContent =
            "Inga projekt matchar din sökning.";

        return;

    }

    projektstatus.textContent = "";

    projekt.forEach(function (ettProjekt) {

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

        kort.appendChild(rubrik);
        kort.appendChild(kund);
        kort.appendChild(beskrivning);
        kort.appendChild(resultat);

        kort.addEventListener("mouseenter", function () {

            kort.classList.add("aktiv");

        });

        kort.addEventListener("mouseleave", function () {

            kort.classList.remove("aktiv");

        });

        projektlista.appendChild(kort);

    });

}


sokprojekt.addEventListener("input", filtreraProjekt);

sortering.addEventListener("change", filtreraProjekt);


const bilder = [

    {
        sokvag: "bilder/valle/kundkontakt.png",
        alt: "Kundkontakt och personlig rådgivning"
    },

    {
        sokvag: "bilder/valle/klubbavtal.png",
        alt: "Samarbete med fotbollsföreningar"
    },

    {
        sokvag: "bilder/valle/klubbestallningar.png",
        alt: "Förberedelse av klubbeställningar"
    }

];


let aktuelltIndex = 0;

const bildspelBild = document.getElementById("bildspel-bild");
const bildtext = document.getElementById("bildtext");
const knappForra = document.getElementById("knapp-forra");
const knappNasta = document.getElementById("knapp-nasta");


function visaBild() {

    const aktuellBild = bilder[aktuelltIndex];

    bildspelBild.src = aktuellBild.sokvag;
    bildspelBild.alt = aktuellBild.alt;

    bildtext.textContent = aktuellBild.alt;

}


function nastaBild() {

    aktuelltIndex++;

    if (aktuelltIndex >= bilder.length) {

        aktuelltIndex = 0;

    }

    visaBild();

}


function forraBild() {

    aktuelltIndex--;

    if (aktuelltIndex < 0) {

        aktuelltIndex = bilder.length - 1;

    }

    visaBild();

}


knappNasta.addEventListener("click", nastaBild);

knappForra.addEventListener("click", forraBild);


visaBild();

hamtaProjekt();
const valleKnapp = document.getElementById("valle-knapp");
const fotboll = document.getElementById("fotboll");


function startaFotbollsanimation() {

    if (fotboll.classList.contains("snurrar")) {

        return;

    }

    fotboll.classList.add("snurrar");

}


function avslutaFotbollsanimation() {

    fotboll.classList.remove("snurrar");

}


valleKnapp.addEventListener("click", startaFotbollsanimation);

fotboll.addEventListener("animationend", avslutaFotbollsanimation);