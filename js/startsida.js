// INTRO | Växlar klasserna som startsida.css använder för skottet och sidfoten.
// Vid återbesök i samma flik eller en länk med ankare visas sidfoten direkt.
function startaStadionIntro() {
    const sessionsnyckel = "matchstart-stadionintro-visat";
    const html = document.documentElement;

    // Direktlänkar som #sortiment går förbi introt.
    if (window.location.hash) {
        return;
    }

    try {
        // sessionStorage gör att introt bara visas en gång per flik (kursboken, Web Storage API).
        if (sessionStorage.getItem(sessionsnyckel)) {
            return;
        }
        sessionStorage.setItem(sessionsnyckel, "1");
    } catch {
        // Hoppa över introt om webbläsaren blockerar sessionslagring.
        return;
    }

    const boll = document.querySelector(".stadion-boll");
    let animationenArKlar = false;

    function skjutBollen() {
        // Om sidan laddade långsamt kan reservtimern redan ha avslutat introt.
        if (animationenArKlar) {
            return;
        }

        boll.classList.add("boll-skjuts");
    }

    function avslutaIntrot() {
        // Både animationend och reservtimern kan anropa funktionen.
        if (animationenArKlar) {
            return;
        }

        // CSS döljer bollen och låter planen krympa när klasserna byts.
        animationenArKlar = true;
        boll.classList.remove("boll-skjuts");
        html.classList.remove("stadion-intro");
        html.classList.add("stadion-klar");
    }

    function vantaPaSkottet() {
        // Vänta en halv sekund efter att sidan och bilderna har laddats.
        setTimeout(skjutBollen, 500);
    }

    // INTRO | load väntar in bilderna. animationend anropar avslutaIntrot när skottet är klart.
    window.addEventListener("load", vantaPaSkottet);
    boll.addEventListener("animationend", avslutaIntrot);
    html.classList.add("stadion-intro");

    // Starta reservtimern direkt så att introt kan avslutas även om bilderna dröjer.
    setTimeout(avslutaIntrot, 5000);
}

startaStadionIntro();
