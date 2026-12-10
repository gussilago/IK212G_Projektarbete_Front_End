const bilder = [
    {
        sokvag: "bilder/jonas/aterbruk-begagnade.png",
        beskrivning: "Återbruk av fotbollsskor"
    },
    {
        sokvag: "bilder/jonas/hallbara-forpackningar.png",
        beskrivning: "Hållbara förpackningar"
    },
    {
        sokvag: "bilder/jonas/utrustningsbank.png",
        beskrivning: "Utrustning för utlåning"
    }
];

let bildnummer = 0;

const bildspelsbild = document.getElementById("bildspelsbild");
const foregaende = document.getElementById("foregaende");
const nasta = document.getElementById("nasta");

function visaBild() {
    bildspelsbild.src = bilder[bildnummer].sokvag;
    bildspelsbild.alt = bilder[bildnummer].beskrivning;
}

nasta.addEventListener("click", function () {
    bildnummer++;

    if (bildnummer >= bilder.length) {
        bildnummer = 0;
    }

    visaBild();
});

foregaende.addEventListener("click", function () {
    bildnummer--;

    if (bildnummer < 0) {
        bildnummer = bilder.length - 1;
    }

    visaBild();
});

const projektlista = document.getElementById("projektlista");
const sokprojekt = document.getElementById("sokprojekt");
const sortering = document.getElementById("sortering");

let allaProjekt = [];

function visaProjekt(projekt) {
    projektlista.innerHTML = "";

    projekt.forEach(function (ettProjekt) {
        const projektkort = document.createElement("article");
        projektkort.classList.add("projektkort");

       // Transitionseffekter för projektkort styrda av js.
        projektkort.addEventListener("mouseenter", function () {
            projektkort.classList.add("aktiv");
        });

        projektkort.addEventListener("mouseleave", function () {
            projektkort.classList.remove("aktiv");
        });

        const rubrik = document.createElement("h3");
        rubrik.textContent = ettProjekt.titel;

        const kund = document.createElement("p");
        kund.textContent = "Kund: " + ettProjekt.kund;

        const beskrivning = document.createElement("p");
        beskrivning.textContent = ettProjekt.beskrivning;

        projektkort.appendChild(rubrik);
        projektkort.appendChild(kund);
        projektkort.appendChild(beskrivning);

        projektlista.appendChild(projektkort);
    });
}

function filtreraProjekt() {
    const soktext = sokprojekt.value.toLowerCase();

    const filtreradeProjekt = allaProjekt.filter(function (ettProjekt) {
        return ettProjekt.titel.toLowerCase().includes(soktext);
    });

    filtreradeProjekt.sort(function (projekt1, projekt2) {
        return projekt1.titel.localeCompare(projekt2.titel, "sv");
    });

    if (sortering.value === "fallande") {
        filtreradeProjekt.reverse();
    }

    visaProjekt(filtreradeProjekt);
}

sokprojekt.addEventListener("input", filtreraProjekt);
sortering.addEventListener("change", filtreraProjekt);

axios.get("json/person3.json")
    .then(function (svar) {
        allaProjekt = svar.data;
        filtreraProjekt();
    })
    .catch(function (fel) {
        console.error(fel);
        projektlista.textContent = "Det gick inte att hämta projekten.";
    });

