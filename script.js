// Dichiarazione della funzione toggleMenu
function toggleMenu()          
{                               
    // Cerca nell'HTML l'elemento che ha id="menu" e lo salva nella variabile "menu"
    const menu = document.getElementById("menu");
    
    /* Aggiunge la classe "hidden" se non c'è
    oppure la toglie se è già presente.
    In pratica: mostra o nasconde il menu */
    menu.classList.toggle("hidden");
}  

//funzione per mostrare l'orario
function mostraDataOra() {
    function aggiorna() {
        const now = new Date();

        const data = now.toLocaleDateString("it-IT");
        const ora = now.toLocaleTimeString("it-IT");

        document.getElementById("dataOra").innerHTML =
            "Data: " + data + "<br>Ora: " + ora;
    }

    // Aggiorna subito
    aggiorna();

    // Poi aggiorna ogni secondo
    setInterval(aggiorna, 1000);
}

//funzione per mostrare il menu una volta cliccato il pulsante
function mostra(tipo) {
    const overlay = document.getElementById("contenuto");
    overlay.classList.remove("hidden");

    let contenuto = `<div class="box" onclick="event.stopPropagation()">`;

    if (tipo === "info") {
        contenuto += `
            <h2>INFORMAZIONI PERSONALI</h2>
            <ul>
                <li><strong>Email:</strong> lorenzopio.strazzeri22@iti-marconi.edu.it</li>
                <li><strong>Telefono:</strong> +39 347 6641299</li>
                <li><strong>Città di nascita:</strong> Roma</li>
                <li><strong>Città di residenza:</strong> Campobasso</li>
            </ul>
        `;
    }

    if (tipo === "skills") {
        contenuto += `
            <h2>COMPETENZE</h2>
            <ul>
                <li>HTML & CSS</li>
                <li>C & C++</li>
                <li>JavaScript base</li>
                <li>Problem solving</li>
                <li>Powerlifter</li>
            </ul>
        `;
    }

    if (tipo === "experience") {
        contenuto += `
            <h2>ESPERIENZE</h2>
            <p>2025 – Stage presso Dimenzione</p>
            <p>2023 – Gara powerlifting</p>
        `;
    }

    contenuto += `</div>`;
    overlay.innerHTML = contenuto;
}

function chiudi() {
    const overlay = document.getElementById("contenuto");
    overlay.classList.add("hidden");
    overlay.innerHTML = "";
}


