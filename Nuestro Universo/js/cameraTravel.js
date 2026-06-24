// =====================
// VIAJE DE CÁMARA
// =====================

let targetPlanet = null;

function travelToPlanet(planet){

    targetPlanet = planet;

}


function animateCameraTravel(){

    if(targetPlanet){

        let destination = targetPlanet.position.clone();

        destination.x += 20;

        destination.y += 10;

        destination.z += 20;

        camera.position.lerp(
            destination,
            0.01
        );

        controls.target.lerp(
            targetPlanet.position,
            0.01
        );

    }

}