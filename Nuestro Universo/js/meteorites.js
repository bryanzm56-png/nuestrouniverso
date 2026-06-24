// =====================
// METEORITOS
// =====================

const meteorites = [];

function createMeteorite(){

    const geometry = new THREE.SphereGeometry(
        1.5,
        12,
        12
    );

    const material = new THREE.MeshStandardMaterial({

        color:0x888888

    });

    const meteorite = new THREE.Mesh(
        geometry,
        material
    );

    meteorite.position.set(

        (Math.random()-0.5)*3000,

        (Math.random()-0.5)*1000,

        -2000

    );

    meteorite.userData = {

        speed : 3 + Math.random()*4

    };

    scene.add(
        meteorite
    );

    meteorites.push(
        meteorite
    );

}


// CREAR METEORITOS

for(let i=0;i<10;i++){

    createMeteorite();

}


// ANIMACIÓN

function animateMeteorites(){

    meteorites.forEach(meteorite=>{

        meteorite.position.x += meteorite.userData.speed;

        meteorite.position.z += meteorite.userData.speed;

        meteorite.rotation.x += 0.02;

        meteorite.rotation.y += 0.02;

        if(meteorite.position.z > 1500){

            meteorite.position.set(

                (Math.random()-0.5)*3000,

                (Math.random()-0.5)*1000,

                -2000

            );

        }

    });

}