// ======================
// PORTAL FINAL ❤️
// ======================

const portal = document.getElementById("portal");

function showPortal(){

    if(portal){

        portal.style.display = "block";

    }

}

if(portal){

    portal.addEventListener("click", ()=>{

        panel.classList.add("active");

        panelTitle.innerHTML = "💌 Para Denisse";

        panelContent.innerHTML = `

        <div style="
        text-align:center;
        padding:20px;
        ">

        <h2>Mi Denissita ❤️</h2>

        <p>
        Si llegaste hasta aquí,
        significa que recorriste nuestro pequeño universo.
        </p>

        <p>
        Gracias por cada recuerdo,
        cada risa,
        cada aventura
        y cada momento que hemos construido juntos.
        </p>

        <p>
        Te elegiría una y mil veces más.
        </p>

        <p>
        ✨ Te amo ✨
        </p>

        </div>

        `;

    });

}