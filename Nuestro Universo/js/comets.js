// ======================
// COMETAS
// ======================

const comets = [];

function createComet(){

    const geometry = new THREE.SphereGeometry(
        0.8,
        16,
        16
    );

    const material = new THREE.MeshBasicMaterial({
        color:0xffffff
    });

    const comet = new THREE.Mesh(
        geometry,
        material
    );

    comet.position.set(

        (Math.random()-0.5)*1500,

        (Math.random()-0.5)*1000,

        -1000

    );

    comet.userData = {

        speed : 5 + Math.random()*5

    };

    scene.add(
        comet
    );

    comets.push(
        comet
    );

}


// CREAR ALGUNOS COMETAS

for(let i=0;i<5;i++){

    createComet();

}


// ======================
// ANIMACIÓN
// ======================

function animateComets(){

    comets.forEach(comet=>{

        comet.position.x += comet.userData.speed;

        comet.position.z += comet.userData.speed;

        if(comet.position.z > 1000){

            comet.position.set(

                (Math.random()-0.5)*1500,

                (Math.random()-0.5)*1000,

                -1000

            );

        }

    });

}