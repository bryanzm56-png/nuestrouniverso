// ======================
// NUESTRA HISTORIA ❤️
// ======================

const timelineEvents = [

{
fecha:"Marzo 2021 ❤️",
titulo:"Nos conocimos",
imagen:"assets/images/foto1.jpg",
descripcion:
"Sin saberlo, aquí comenzó nuestro pequeño universo. Todo empezó con una conversación y con la posibilidad de encontrarnos."
},

{
fecha:"🌹",
titulo:"Nuestras primeras citas",
imagen:"assets/images/foto2.jpg",
descripcion:
"Momentos simples que se volvieron recuerdos inolvidables. Salidas, risas y la emoción de seguir conociéndonos."
},

{
fecha:"🐶❤️",
titulo:"Nuestro hijo peludo",
imagen:"assets/images/perrito.jpg",
descripcion:
"Aunque ya no está físicamente con nosotros, siempre será parte de nuestra familia y de nuestros recuerdos más bonitos."
},

{
fecha:"👨‍👩‍👧",
titulo:"Nuestra hija según la IA",
imagen:"assets/images/hijaIA.jpg",
descripcion:
"Un recuerdo divertido e imaginario que representa nuestros sueños, nuestras risas y la idea de un futuro juntos."
},

{
fecha:"17 de junio del 2023 🎶",
titulo:"Caifanes en Villahermosa",
imagen:"assets/images/caifanes.jpg",
descripcion:
"Fuimos juntos a ver a Caifanes en vivo. Una noche especial llena de música, emoción y recuerdos que siempre llevaré conmigo."
},

{
fecha:"∞ ❤️",
titulo:"Hasta el infinito y más allá",
imagen:"assets/images/foto4.jpg",
descripcion:
"Y todavía seguimos escribiendo nuestra historia..."
}

];


// ======================
// ABRIR TIMELINE
// ======================

function openTimeline(){

panel.classList.add("active");

panelTitle.innerHTML =
"📖 Nuestra Historia";

let html = "";

timelineEvents.forEach(event=>{

html += `

<div class="timelineBlock">

<div class="timelineDate">
${event.fecha}
</div>

<div class="timelineTitle">
${event.titulo}
</div>

<img
class="photoCard"
src="${event.imagen}"
>

<div class="timelineText">
${event.descripcion}
</div>

<hr>

</div>

`;

});

panelContent.innerHTML = html;

}