// ===============================
// NUESTRO UNIVERSO V4
// Parte 1/2
// ===============================

const scene = new THREE.Scene();

scene.fog = new THREE.FogExp2(0x02040f, 0.00035);

// Cámara
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    5000
);

camera.position.set(0, 20, 120);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// Controles
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 20;
controls.maxDistance = 500;

// ===============================
// LUCES
// ===============================

const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const sunLight = new THREE.PointLight(0xffffff, 5, 2000);
scene.add(sunLight);

// ===============================
// SOL CENTRAL
// ===============================

const sunGeometry = new THREE.SphereGeometry(12, 64, 64);

const sunMaterial = new THREE.MeshBasicMaterial({
    color: 0xffc44d
});

const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

sunLight.position.copy(sun.position);

// Halo del sol
const haloGeometry = new THREE.SphereGeometry(15, 64, 64);

const haloMaterial = new THREE.MeshBasicMaterial({
    color: 0xffaa33,
    transparent: true,
    opacity: 0.15
});

const halo = new THREE.Mesh(haloGeometry, haloMaterial);
scene.add(halo);

// ===============================
// ESTRELLAS
// ===============================

const starGeometry = new THREE.BufferGeometry();

const starVertices = [];

for (let i = 0; i < 10000; i++) {

    const x = (Math.random() - 0.5) * 4000;
    const y = (Math.random() - 0.5) * 4000;
    const z = (Math.random() - 0.5) * 4000;

    starVertices.push(x, y, z);
}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starVertices, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 1
});

const stars = new THREE.Points(starGeometry, starMaterial);

scene.add(stars);

// ===============================
// PLANETAS
// ===============================

const planets = [];

function createPlanet(color, size, distance, speed, name) {

    const geometry = new THREE.SphereGeometry(size, 64, 64);

    const material = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.15
    });

    const planet = new THREE.Mesh(geometry, material);

    scene.add(planet);

    planets.push({
        mesh: planet,
        distance,
        speed,
        angle: Math.random() * Math.PI * 2,
        name
    });

    return planet;
}

// ===============================
// PLANETAS PRINCIPALES
// ===============================

createPlanet(0xff69b4, 4, 40, 0.002, "Nuestra Historia");
createPlanet(0x7b68ee, 4, 70, 0.0014, "Galería");
createPlanet(0x00ffff, 4, 100, 0.001, "Canciones");
createPlanet(0xffd700, 4, 140, 0.0007, "Final");

// ===============================
// PLANETAS SECUNDARIOS
// ===============================

createPlanet(0x00ff99, 2, 170, 0.0008, "");
createPlanet(0xff4444, 2.5, 200, 0.0005, "");
createPlanet(0x66ccff, 1.8, 230, 0.0006, "");
createPlanet(0xffffff, 2.2, 260, 0.0004, "");
createPlanet(0xffaa00, 2.4, 290, 0.00045, "");
createPlanet(0xaa88ff, 2.1, 320, 0.00035, "");
createPlanet(0x44ffcc, 2.3, 350, 0.0003, "");
createPlanet(0xff88aa, 2, 380, 0.00025, "");

// ===============================
// RAYCASTER
// ===============================

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener("click", (event) => {

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const intersects = raycaster.intersectObjects(
        planets.map(p => p.mesh)
    );

    if (intersects.length > 0) {

    const selected = planets.find(
        p => p.mesh === intersects[0].object
    );

    travelToPlanet(selected);

    // HISTORIA
    if(selected.name==="Nuestra Historia"){

    playHistoryMusic();

    openTimeline();

}

if(selected.name==="Galería"){

    openGallery();

}
if(selected.name==="Canciones"){

    panel.classList.add("active");

    panelTitle.innerHTML =
    "🎵 Nuestras Canciones";

    panelContent.innerHTML = `

    <div style="text-align:center;">

        <h2>🎵 Fallin' All In You</h2>

        <p>
        La canción que siempre me recordará a ti ❤️
        </p>

        <button onclick="
        window.open(
        'https://youtu.be/D5P1R6CRsoM?si=0eS3c7X_RIwGsu_c',
        '_blank'
        )">
        Escuchar
        </button>

        <br><br><br>

        <h2>🎵 Te Estoy Mirando</h2>

        <p>
        Otra canción especial de nuestro universo ✨
        </p>

        <button onclick="
        window.open(
        'https://youtu.be/xoR6WdaI4A0?si=faqrQ3KHRLnHpbeW',
        '_blank'
        )">
        Escuchar
        </button>

    </div>

    `;

}

if(selected.name==="Final"){

    showEnding();

}
}

});

// ===============================
// VIAJE ENTRE PLANETAS
// ===============================

function travelToPlanet(planet) {

    if (!planet) return;

    const target = planet.mesh.position;

    gsap.to(camera.position, {

        duration: 2,

        x: target.x + 12,
        y: target.y + 6,
        z: target.z + 12,

        ease: "power2.inOut"
    });

}

// ===============================
// ELEMENTOS HTML
// ===============================

const panel = document.getElementById("planetPanel");

const panelTitle = document.getElementById("panelTitle");

const panelContent = document.getElementById("panelContent");

const closePanel = document.getElementById("closePanel");

if(closePanel){

    closePanel.onclick = ()=>{

        panel.classList.remove("active");

    };

}
// ===============================
// INFORMACIÓN DE LOS PLANETAS
// ===============================

const planetInfo = {

    "Nuestra Historia":
        "Aquí viven nuestros recuerdos, nuestras risas y cada momento que hemos compartido.",

    "Galería":
        "Las fotos de todos esos momentos que siempre quiero recordar contigo.",

    "Canciones":
        "Las canciones que me recuerdan a ti y a nuestra historia.",

    "Final":
        "El último planeta... donde te espera una carta especial ❤️"

};

// ===============================
// ETIQUETAS FLOTANTES
// ===============================

const labels = [];

planets.forEach(p => {

    if (p.name !== "") {

        const div = document.createElement("div");
        div.className = "planetLabel";
        div.innerText = p.name;

        document.body.appendChild(div);

        labels.push({
            element: div,
            planet: p
        });

    }

});

// ===============================
// COMETAS
// ===============================

const comets = [];

for (let i = 0; i < 15; i++) {

    const geometry = new THREE.SphereGeometry(0.6, 16, 16);

    const material = new THREE.MeshBasicMaterial({
        color: 0xffffff
    });

    const comet = new THREE.Mesh(geometry, material);

    comet.position.set(
        (Math.random() - 0.5) * 2500,
        (Math.random() - 0.5) * 2500,
        (Math.random() - 0.5) * 2500
    );

    scene.add(comet);

    comets.push({
        mesh: comet,
        speed: Math.random() * 1.5 + 0.5
    });

}

// ===============================
// METEORITOS
// ===============================

const asteroids = [];

for (let i = 0; i < 200; i++) {

    const geometry = new THREE.IcosahedronGeometry(
        Math.random() * 0.7 + 0.3
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0x777777
    });

    const asteroid = new THREE.Mesh(geometry, material);

    asteroid.position.set(
        (Math.random() - 0.5) * 3000,
        (Math.random() - 0.5) * 3000,
        (Math.random() - 0.5) * 3000
    );

    scene.add(asteroid);

    asteroids.push(asteroid);

}

// ===============================
// PORTAL FINAL
// ===============================

const portalGeometry = new THREE.TorusGeometry(
    10,
    1,
    32,
    100
);

const portalMaterial = new THREE.MeshBasicMaterial({

    color: 0xff00ff

});

const portal = new THREE.Mesh(
    portalGeometry,
    portalMaterial
);

portal.position.set(140, 0, 0);

scene.add(portal);

// ===============================
// ANIMACIÓN PRINCIPAL
// ===============================

function animate() {

    requestAnimationFrame(animate);

    controls.update();

    halo.rotation.y += 0.002;

    stars.rotation.y += 0.0001;

    portal.rotation.x += 0.01;
    portal.rotation.y += 0.01;

    // Movimiento planetas
    planets.forEach(p => {

        p.angle += p.speed;

        p.mesh.position.x =
            Math.cos(p.angle) * p.distance;

        p.mesh.position.z =
            Math.sin(p.angle) * p.distance;

        p.mesh.rotation.y += 0.01;

    });

    // Cometas
    comets.forEach(c => {

        c.mesh.position.x += c.speed;

        if (c.mesh.position.x > 1500) {

            c.mesh.position.x = -1500;

        }

    });

    // Meteoritos
    asteroids.forEach(a => {

        a.rotation.x += 0.01;
        a.rotation.y += 0.01;

    });

    // Posición de etiquetas
    labels.forEach(label => {

        const pos = label.planet.mesh.position.clone();

        pos.project(camera);

        const x =
            (pos.x * 0.5 + 0.5) * window.innerWidth;

        const y =
            (-pos.y * 0.5 + 0.5) * window.innerHeight;

        label.element.style.left = x + "px";
        label.element.style.top = y + "px";

    });

    renderer.render(scene, camera);

}

animate();

// ===============================
// PANEL DE INFORMACIÓN
// ===============================

function travelToPlanet(planet) {

    if (!planet) return;

    gsap.to(camera.position, {

        duration: 2,

        x: planet.mesh.position.x + 12,
        y: planet.mesh.position.y + 6,
        z: planet.mesh.position.z + 12,

        ease: "power2.inOut"

    });

    if (planetInfo[planet.name]) {

    panel.classList.add("active");

    panelTitle.innerText = planet.name;

    panelContent.innerText =
        planetInfo[planet.name];

}

}

// ===============================
// RESIZE
// ===============================

window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});

// ===============================
// MÚSICA DE FONDO
// ===============================

const music = document.getElementById("bgMusic");

document.body.addEventListener("click", () => {

    if (music.paused) {

        music.play();

    }

}, { once: true });
// ===============================
// BOTÓN DE INICIO
// ===============================

const startButton =
document.getElementById("startButton");

const intro =
document.getElementById("intro");

if(startButton && intro){

    startButton.addEventListener(
        "click",
        ()=>{

            intro.style.opacity = "0";

            setTimeout(()=>{

                intro.style.display = "none";

            },1000);

        }
    );

}
// ===============================
// FIN DEL SCRIPT V4
// ===============================