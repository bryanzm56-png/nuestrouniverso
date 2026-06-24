// =====================
// CONSTELACIONES
// =====================

const constellationStars = [];

function createConstellationStar(x,y,z){

    const geometry = new THREE.SphereGeometry(
        1,
        12,
        12
    );

    const material = new THREE.MeshBasicMaterial({

        color:0xffffff

    });

    const star = new THREE.Mesh(
        geometry,
        material
    );

    star.position.set(
        x,
        y,
        z
    );

    scene.add(
        star
    );

    constellationStars.push(
        star
    );

}


// B + D

createConstellationStar(-80,50,-200);

createConstellationStar(-70,60,-200);

createConstellationStar(-60,50,-200);

createConstellationStar(-50,60,-200);

createConstellationStar(-40,50,-200);


// 03·2021

createConstellationStar(80,60,-200);

createConstellationStar(90,55,-200);

createConstellationStar(100,50,-200);

createConstellationStar(110,55,-200);

createConstellationStar(120,60,-200);


// ANIMACIÓN

function animateConstellations(){

    constellationStars.forEach(star=>{

        star.scale.x =
        1 + Math.sin(Date.now()*0.002)*0.2;

        star.scale.y =
        star.scale.x;

        star.scale.z =
        star.scale.x;

    });

}