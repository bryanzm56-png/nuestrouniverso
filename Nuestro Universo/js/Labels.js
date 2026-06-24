// =====================
// ETIQUETAS
// =====================

const labelInicio =
document.getElementById(
"labelInicio"
);

const labelHistoria =
document.getElementById(
"labelHistoria"
);

const labelRecuerdos =
document.getElementById(
"labelRecuerdos"
);

const labelFuturo =
document.getElementById(
"labelFuturo"
);


function updateLabels(){

if(planets.length < 4) return;


// INICIO

let vector = planets[0]
.position
.clone();

vector.project(camera);

labelInicio.style.left =
((vector.x*0.5+0.5)
*
window.innerWidth)
+"px";

labelInicio.style.top =
((-vector.y*0.5+0.5)
*
window.innerHeight)
+"px";


// HISTORIA

vector = planets[1]
.position
.clone();

vector.project(camera);

labelHistoria.style.left =
((vector.x*0.5+0.5)
*
window.innerWidth)
+"px";

labelHistoria.style.top =
((-vector.y*0.5+0.5)
*
window.innerHeight)
+"px";


// RECUERDOS

vector = planets[2]
.position
.clone();

vector.project(camera);

labelRecuerdos.style.left =
((vector.x*0.5+0.5)
*
window.innerWidth)
+"px";

labelRecuerdos.style.top =
((-vector.y*0.5+0.5)
*
window.innerHeight)
+"px";


// FUTURO

vector = planets[3]
.position
.clone();

vector.project(camera);

labelFuturo.style.left =
((vector.x*0.5+0.5)
*
window.innerWidth)
+"px";

labelFuturo.style.top =
((-vector.y*0.5+0.5)
*
window.innerHeight)
+"px";

}