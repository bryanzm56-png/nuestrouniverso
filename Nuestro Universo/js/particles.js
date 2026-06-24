// =====================
// POLVO ESPACIAL
// =====================

const particleGeometry =
new THREE.BufferGeometry();

const particleVertices = [];

for(let i=0;i<5000;i++){

particleVertices.push(

(Math.random()-0.5)*3000,

(Math.random()-0.5)*3000,

(Math.random()-0.5)*3000

);

}

particleGeometry.setAttribute(

'position',

new THREE.Float32BufferAttribute(

particleVertices,

3

)

);

const particleMaterial =
new THREE.PointsMaterial({

color:0xffffff,

size:0.5,

transparent:true,

opacity:0.5

});

const particles =
new THREE.Points(

particleGeometry,

particleMaterial

);

scene.add(

particles

);


// =====================
// ANIMACIÓN
// =====================

function animateParticles(){

particles.rotation.y += 0.0002;

particles.rotation.x += 0.00005;

}