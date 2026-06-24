// ======================
// CONSTELACIONES OCULTAS
// ======================

if(typeof scene !== "undefined"){

function crearConstelacion(puntos){

    const geometry =
    new THREE.BufferGeometry();

    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
            puntos,
            3
        )
    );

    const material =
    new THREE.LineBasicMaterial({

        color:0xffffff,

        transparent:true,

        opacity:0.35

    });

    const line =
    new THREE.Line(
        geometry,
        material
    );

    scene.add(line);

}


// ❤️

crearConstelacion([

-220,120,-500,
-210,140,-500,
-190,140,-500,
-180,120,-500,
-200,90,-500,
-220,120,-500

]);


// ∞

crearConstelacion([

220,-80,-600,
240,-60,-600,
260,-80,-600,
240,-100,-600,
220,-80,-600,

200,-60,-600,
180,-80,-600,
200,-100,-600,
220,-80,-600

]);


// B + D

crearConstelacion([

-420,-150,-700,
-420,-80,-700,
-390,-95,-700,
-420,-115,-700,
-390,-135,-700,
-420,-150,-700

]);

}