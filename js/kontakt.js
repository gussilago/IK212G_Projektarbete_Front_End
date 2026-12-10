
// KONTAKTFORMULÄR | Kontrollerar formuläret i kontakt.html medan besökaren skriver.
// kontakt.css ger fälten deras grundstil. Valideringen körs i webbläsaren.
const form = document.querySelector("form")

// Avbryt upplägget om formuläret saknas. Fältens id:n kopplar sedan koden till rätt fält.
if (form) {

    const namnInput = document.getElementById("namn")
    const telefonInput = document.getElementById("telefon")
    const epostInput = document.getElementById("epost")
    const meddelandeInput = document.getElementById("meddelande")

    // KONTAKTFORMULÄR | Alla kontroller använder geFeedback för att färga kant och bakgrund.
    // Funktionen tar emot fältet och resultatet true eller false.
    const geFeedback = (inputElement, arGiltig) => {
        if (arGiltig) {
            inputElement.style.borderColor = "#0E7C3A"
            inputElement.style.backgroundColor = "#f0fff4"
        } else {
            inputElement.style.borderColor = "#d9534f"
            inputElement.style.backgroundColor = "#fff5f5"
        }
    }

    // NAMN | trim tar bort blanktecken i kanterna. Loopen räknar bokstäver a–z och åäö.
    // Minst två bokstäver krävs. Mellanslag, bindestreck och rak apostrof får också finnas.
    const valideraNamn = () => {
        const namnVarde = namnInput.value.trim()

        let allaTeckenOkej = true
        let antalBokstaver = 0

        for (let i = 0; i < namnVarde.length; i++) {
            const tecken = namnVarde[i].toLowerCase()

            if ("abcdefghijklmnopqrstuvwxyzåäö".includes(tecken)) {
                antalBokstaver++
            } else if (!" -'".includes(tecken)) {
                allaTeckenOkej = false
            }
        }

        if (antalBokstaver >= 2 && allaTeckenOkej) {
            geFeedback(namnInput, true)
            return true
        } else {
            geFeedback(namnInput, false)
            return false
        }
    }

    // TELEFON | Efter trim granskar loopen ett tecken i taget och räknar siffrorna.
    // Kräver 7–15 siffror. Mellanslag och bindestreck tillåts. Plus får bara stå först.
    const valideraTelefon = () => {
        const telVarde = telefonInput.value.trim()

        let allaTeckenOkej = true
        let antalSiffror = 0

        for (let i = 0; i < telVarde.length; i++) {
            if ("0123456789".includes(telVarde[i])) {
                antalSiffror++
            } else if (!"+- ".includes(telVarde[i])) {
                allaTeckenOkej = false
            }

            if (telVarde[i] === "+" && i !== 0) {
                allaTeckenOkej = false
            }
        }

        if (antalSiffror >= 7 && antalSiffror <= 15 && allaTeckenOkej) {
            geFeedback(telefonInput, true)
            return true
        } else {
            geFeedback(telefonInput, false)
            return false
        }
    }

    // E-POST | Kräver @, en punkt efter @ och att webbläsarens kontroll av e-postfältet godkänner värdet.
    // Det här kontrollerar formatet. Adressens existens kontrolleras inte.
    const valideraEpost = () => {
        const epostVarde = epostInput.value.trim()

        // validity.valid är webbläsarens kontroll av type="email". Koden jämför även
        // platsen för sista punkten med platsen för första @ i den trimmade texten.
        if (epostVarde.includes("@") &&
            epostVarde.includes(".") &&
            epostInput.validity.valid &&
            epostVarde.lastIndexOf(".") > epostVarde.indexOf("@")) {

            geFeedback(epostInput, true)
            return true
        } else {
            geFeedback(epostInput, false)
            return false
        }
    }

    // MEDDELANDE | Efter trim måste minst ett tecken finnas kvar. Bara blanktecken ger false.
    const valideraMeddelande = () => {
        const meddelandeVarde = meddelandeInput.value.trim()

        if (meddelandeVarde.length > 0) {
            geFeedback(meddelandeInput, true)
            return true
        } else {
            geFeedback(meddelandeInput, false)
            return false
        }
    }

    // KONTAKTFORMULÄR | input-lyssnarna kör rätt kontroll när fältets värde ändras.
    namnInput.addEventListener("input", valideraNamn)
    telefonInput.addEventListener("input", valideraTelefon)
    epostInput.addEventListener("input", valideraEpost)
    meddelandeInput.addEventListener("input", valideraMeddelande)

    // KONTAKTFORMULÄR | submit kör alla fyra kontroller igen. preventDefault stoppar den vanliga inskickningen.
    // && kräver att alla fyra resultat är true för att visa tackmeddelandet. Formuläret skickas inte vidare.
    // Om webbläsaren stoppar ett ogiltigt e-postformat kan submit-lyssnaren utebli.
    form.addEventListener("submit", (e) => {
        e.preventDefault()

        // Kör alla kontroller först så att varje fält får återkoppling även om ett annat har fel.
        const namnOk = valideraNamn()
        const telOk = valideraTelefon()
        const epostOk = valideraEpost()
        const meddelandeOk = valideraMeddelande()

        if (namnOk && telOk && epostOk && meddelandeOk) {
            alert("Tack för ditt meddelande! Formuläret är korrekt ifyllt.")
        } else {
            alert("Vänligen korrigera fälten som markerats med rött innan du skickar.")
        }
    })
}
