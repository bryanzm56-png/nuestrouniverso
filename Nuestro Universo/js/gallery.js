// ======================
// GALERÍA DE RECUERDOS ❤️
// ======================

const galleryImages = [

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto3.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto5.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto6.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto7.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto8.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto9.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto10.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto11.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto12.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto13.jpg"
},

{
titulo:"📸 Recuerdo",
descripcion:"",
imagen:"assets/images/foto14.jpg"
}

];


// ======================
// ABRIR GALERÍA
// ======================

function openGallery(){

panel.classList.add("active");

panelTitle.innerHTML =
"📷 Galería Completa";

let html = "";

galleryImages.forEach(foto=>{

html += `

<img
class="photoCard"
src="${foto.imagen}"
>

`;

});

panelContent.innerHTML = html;

}