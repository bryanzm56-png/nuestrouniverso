// ======================
// MENSAJES SECRETOS
// ======================

const universeMessages = [

"Te volvería a elegir ❤️",

"Todo comenzó contigo ✨",

"Marzo 2021 ❤️",

"Nuestro universo no tiene final",

"Mi hogar siempre eres tú ❤️",

"Gracias por existir",

"Hasta el infinito y más allá ❤️",

"Sigues siendo mi persona favorita",

"Mi lugar favorito siempre será contigo"

];

let currentUniverseMessage = 0;

function animateSecretMessages(){

    const messageDiv =
    document.getElementById(
    "secretMessage"
    );

    if(!messageDiv) return;

    if(
    Date.now()%25000 < 50
    ){

        messageDiv.innerHTML =
        universeMessages[
        currentUniverseMessage
        ];

        messageDiv.style.opacity = 1;

        setTimeout(()=>{

            messageDiv.style.opacity = 0;

        },6000);

        currentUniverseMessage++;

        if(
        currentUniverseMessage >= universeMessages.length
        ){

            currentUniverseMessage = 0;

        }

    }

}