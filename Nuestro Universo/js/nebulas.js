// ===== NEBULOSAS =====

const nebulas = [];

function createNebula(color, size, x, y, z){

    const geometry = new THREE.SphereGeometry(
        size,
        32,
        32
    );

    const material = new THREE.MeshBasicMaterial({

        color: color,

        transparent: true,

        opacity: 0.05,

        side: THREE.BackSide

    });

    const nebula = new THREE.Mesh(
        geometry,
        material
    );

    nebula.position.set(
        x,
        y,
        z
    );

    scene.add(
        nebula
    );

    nebulas.push(
        nebula
    );

}

// NEBULOSAS PRINCIPALES

createNebula(
0x4422aa,
800,
0,
0,
0
);

createNebula(
0x111144,
1200,
0,
0,
0
);

createNebula(
0x662266,
1600,
0,
0,
0
);


// ANIMACIÓN

function animateNebulas(){

    nebulas.forEach(

    nebula=>{

        nebula.rotation.y += 0.0001;

        nebula.rotation.x += 0.00003;

    });

}