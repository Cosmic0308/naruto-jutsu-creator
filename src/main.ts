import "./style.css";
import * as THREE from "three";
const creatorScreen = document.getElementById("game");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101014);

const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);

camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({
  antialias: false,
});

renderer.setSize(400, 300);

const chakraCanvas = document.getElementById("chakra-canvas");

if (chakraCanvas) {
  chakraCanvas.appendChild(renderer.domElement);
}

const orbGeometry = new THREE.SphereGeometry(2, 32, 32);
const orbMaterial = new THREE.MeshPhongMaterial({
  color: 0xff6633,
  emissive: 0x661100,
  shininess: 100,
});
const chakraOrb = new THREE.Mesh(orbGeometry, orbMaterial);

scene.add(chakraOrb);

const chakraColors: { [key: string]: number } = {
  fire: 0xff4422,
  water: 0x2288ff,
  wind: 0x88ffbb,
  earth: 0xa2653e,
  lightning: 0xa2bfff,
};

const light = new THREE.PointLight(0xffffff, 2);
light.position.set(3, 3, 5);

scene.add(light);

// Energy ring material
const ringMaterial1 = new THREE.MeshBasicMaterial({
  color: 0xff4422,
  transparent: true,
  opacity: 0.95,
  side: THREE.DoubleSide,
  depthWrite: false,
});

const ringMaterial2 = new THREE.MeshBasicMaterial({
  color: 0xffaa22,
  transparent: true,
  opacity: 0.85,
  side: THREE.DoubleSide,
  depthWrite: false,
});

const ringMaterial3 = new THREE.MeshBasicMaterial({
  color: 0xffdd55,
  transparent: true,
  opacity: 0.75,
  side: THREE.DoubleSide,
  depthWrite: false,
});

const glowMaterial1 = ringMaterial1.clone();
glowMaterial1.opacity = 0.18;

const glowMaterial2 = ringMaterial2.clone();
glowMaterial2.opacity = 0.18;

const glowMaterial3 = ringMaterial3.clone();
glowMaterial3.opacity = 0.18;

// Create three thick energy rings
const energyRing1 = new THREE.Mesh(
  new THREE.TorusGeometry(2.6, 0.07, 12, 100),
  ringMaterial1
);

const energyRing2 = new THREE.Mesh(
  new THREE.TorusGeometry(2.9, 0.055, 12, 100),
  ringMaterial2
);

const energyRing3 = new THREE.Mesh(
  new THREE.TorusGeometry(2.4, 0.06, 12, 100),
  ringMaterial3
);

const energyRing1Glow = new THREE.Mesh(
  new THREE.TorusGeometry(2.6, 0.18, 12, 100),
  glowMaterial1
);

const energyRing2Glow = new THREE.Mesh(
  new THREE.TorusGeometry(2.9, 0.16, 12, 100),
  glowMaterial2
);

const energyRing3Glow = new THREE.Mesh(
  new THREE.TorusGeometry(2.4, 0.17, 12, 100),
  glowMaterial3
);

// Position the rings at different angles
energyRing1.rotation.set(1.2, 0.3, 0);

energyRing2.rotation.set(0.4, 1.2, 0.5);

energyRing3.rotation.set(0.8, 0.5, 1.2);

// Add rings to the scene
scene.add(energyRing1);
scene.add(energyRing2);
scene.add(energyRing3);

energyRing1Glow.rotation.copy(energyRing1.rotation);
energyRing2Glow.rotation.copy(energyRing2.rotation);
energyRing3Glow.rotation.copy(energyRing3.rotation);

scene.add(energyRing1Glow);
scene.add(energyRing2Glow);
scene.add(energyRing3Glow);
function animate() {
  requestAnimationFrame(animate);

  chakraOrb.rotation.y += 0.01;
  chakraOrb.rotation.x += 0.005;
  energyRing1.rotation.y += 0.012;
  energyRing2.rotation.x -= 0.015;
  energyRing3.rotation.z += 0.01;
  energyRing1Glow.rotation.copy(energyRing1.rotation);
  energyRing2Glow.rotation.copy(energyRing2.rotation);
  energyRing3Glow.rotation.copy(energyRing3.rotation);

  renderer.render(scene, camera);
}

animate();
//CHAKRA NATURE
const chakraButtons =
  document.querySelectorAll<HTMLButtonElement>("[data-nature]");

let selectedNature = "";

chakraButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    chakraButtons.forEach(function (btn) {
      btn.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedNature = button.dataset.nature || "";

    if (chakraColors[selectedNature] !== undefined) {
      orbMaterial.color.setHex(chakraColors[selectedNature]);
      orbMaterial.emissive.setHex(chakraColors[selectedNature]);
      ringMaterial1.color.setHex(chakraColors[selectedNature]);
      ringMaterial2.color.setHex(chakraColors[selectedNature]);
      ringMaterial3.color.setHex(chakraColors[selectedNature]);
    }

    console.log("selected nature :", selectedNature);
  });
});

//HAND SIGNS
let selectedSigns: string[] = [];
const signButtons = document.querySelectorAll<HTMLButtonElement>("[data-sign]");
const signPreview = document.getElementById("sign-preview");

signButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const sign = button.dataset.sign || "";

    if (selectedSigns.length < 5) {
      selectedSigns.push(sign);
      button.classList.add("selected");

      if (signPreview) {
        signPreview.textContent = selectedSigns.join(" → ");
      }
    }

    console.log("selected signs :", selectedSigns);
  });
});

//CLEAR SEQUENCE OF SIGNS
const clearButton = document.getElementById("clear-signs");

if (clearButton) {
  clearButton.addEventListener("click", function () {
    selectedSigns.splice(0, selectedSigns.length);

    signButtons.forEach(function (button) {
      button.classList.remove("selected");
    });

    if (signPreview) {
      signPreview.textContent = "Your hand sign sequence will appear here.";
    }

    console.log("Hand signs cleared!");
  });
}

const techniqueNames: { [key: string]: string } = {
  ram: "Guardian",
  snake: "Serpent",
  tiger: "Fierce",
  bird: "Gale",
  horse: "Inferno",
};

let createdJutsu: {
  name: string;
  nature: string;
  handSigns: string[];
} | null = null;

//CREATE JUTSU
const createJutsuButton = document.getElementById("create-jutsu");
const jutsuDetails = document.getElementById("jutsu-details");
const jutsuPreview = document.getElementById("jutsu-preview");

if (createJutsuButton) {
  createJutsuButton.addEventListener("click", function () {
    // Check whether the player selected everything
    if (selectedNature === "" || selectedSigns.length === 0) {
      if (jutsuPreview) {
        jutsuPreview.textContent =
          "Select a chakra nature and at least one hand sign!";
      }

      return;
    }

    // Create a Jutsu object
    const natureName =
      selectedNature.charAt(0).toUpperCase() + selectedNature.slice(1);

    const firstSign = selectedSigns[0];

    const techniqueTitle = techniqueNames[firstSign];

    const jutsu = {
      name: `${natureName} Style: ${techniqueTitle} Technique`,
      nature: selectedNature,
      handSigns: [...selectedSigns],
    };
    createdJutsu = jutsu;
    orbMaterial.emissiveIntensity = 1.8;

    // Display the created Jutsu
    if (jutsuDetails) {
      jutsuDetails.innerHTML = `
          <h2>JUTSU CREATED!</h2>
  
          <h3>${jutsu.name}</h3>
  
          <div class="jutsu-info">
              <p><strong>Chakra Nature</strong></p>
              <span>${jutsu.nature.toUpperCase()}</span>
          </div>
  
          <div class="jutsu-info">
              <p><strong>Hand Signs</strong></p>
              <span>${jutsu.handSigns.join(" → ")}</span>
          </div>
      `;
    }

    console.log("Created Jutsu:", jutsu);
  });
}

// =============================================
// NARUTO JUTSU CREATOR - TRAINING ARENA
// =============================================

// HTML ELEMENTS

const arenaScreen = document.getElementById("arena-screen");
const arenaCanvas = document.getElementById("arena-canvas");

const enterArena = document.getElementById("enter-arena");
const returnCreator = document.getElementById("return-creator");

const arenaAttackButton = document.getElementById(
  "arena-attack"
) as HTMLButtonElement | null;

const arenaEnemyHPText = document.getElementById("arena-enemy-hp");

const arenaHealthFill = document.getElementById("arena-health-fill");

const arenaStatus = document.getElementById("arena-status");

// =============================================
// 1. SCENE
// =============================================

const arenaScene = new THREE.Scene();

arenaScene.background = new THREE.Color(0x18202b);

// CAMERA

const arenaCamera = new THREE.PerspectiveCamera(60, 700 / 400, 0.1, 1000);

arenaCamera.position.set(0, 6, 12);
arenaCamera.lookAt(0, -0.8, 0);

// RENDERER

const arenaRenderer = new THREE.WebGLRenderer({
  antialias: false,
});

arenaRenderer.setPixelRatio(1);
arenaRenderer.setSize(700, 400);

if (arenaCanvas) {
  arenaCanvas.appendChild(arenaRenderer.domElement);
}

// =============================================
// 2. FLOOR
// =============================================

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshPhongMaterial({
    color: 0x66513b,
  })
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.5;

arenaScene.add(floor);

// GRID

const grid = new THREE.GridHelper(30, 30, 0x9b8060, 0x493b2c);

grid.position.y = -1.48;

arenaScene.add(grid);

// =============================================
// 3. LIGHTING
// =============================================

arenaScene.add(new THREE.AmbientLight(0xffffff, 0.7));

const arenaLight = new THREE.DirectionalLight(0xffffff, 1);

arenaLight.position.set(4, 8, 5);

arenaScene.add(arenaLight);

// =============================================
// 4. TRAINING DUMMY
// =============================================

const dummy = new THREE.Group();

const woodMaterial = new THREE.MeshPhongMaterial({
  color: 0x95602f,
});

const darkWoodMaterial = new THREE.MeshPhongMaterial({
  color: 0x54351f,
});

// Body

const dummyBody = new THREE.Mesh(
  new THREE.CylinderGeometry(0.35, 0.45, 1.5, 12),
  woodMaterial
);

dummyBody.position.y = 0.75;
dummy.add(dummyBody);

// Head

const dummyHead = new THREE.Mesh(
  new THREE.SphereGeometry(0.35, 12, 12),
  darkWoodMaterial
);

dummyHead.position.y = 1.75;
dummy.add(dummyHead);

// Arms

const dummyArms = new THREE.Mesh(
  new THREE.CylinderGeometry(0.12, 0.12, 1.4, 8),
  darkWoodMaterial
);

dummyArms.rotation.z = Math.PI / 2;
dummyArms.position.y = 1.15;

dummy.add(dummyArms);

// Position

dummy.position.set(0, -1.5, 0);

arenaScene.add(dummy);

// =============================================
// 5. COMBAT VARIABLES
// =============================================

let arenaEnemyHP = 100;

let arenaProjectile: THREE.Group | null = null;

let impactEffect: THREE.Mesh | null = null;

let dummyShake = 0;

let impactTime = 0;

let currentDamage = 25;

let currentNature = "fire";

const projectileDirection = new THREE.Vector3();

const projectileTarget = new THREE.Vector3(0, 0.25, 0);

// =============================================
// 6. ELEMENTAL PROJECTILE CREATOR
// =============================================

function createElementalProjectile(nature: string): THREE.Group {
  const group = new THREE.Group();

  let geometry: THREE.BufferGeometry;

  let color: number;

  switch (nature) {
    case "fire":
      geometry = new THREE.SphereGeometry(0.3, 12, 12);

      color = 0xff4422;

      break;

    case "water":
      geometry = new THREE.SphereGeometry(0.3, 16, 12);

      color = 0x2288ff;

      break;

    case "wind":
      geometry = new THREE.TorusGeometry(0.25, 0.09, 8, 16);

      color = 0x88ffbb;

      break;

    case "earth":
      geometry = new THREE.DodecahedronGeometry(0.32, 0);

      color = 0x996633;

      break;

    case "lightning":
      geometry = new THREE.OctahedronGeometry(0.32, 0);

      color = 0xffff33;

      break;

    default:
      geometry = new THREE.SphereGeometry(0.3, 12, 12);

      color = 0xff4422;
  }

  // Main projectile

  const material = new THREE.MeshBasicMaterial({
    color: color,
  });

  const core = new THREE.Mesh(geometry, material);

  group.add(core);

  // Outer energy shell

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.43, 10, 10),
    new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    })
  );

  group.add(glow);

  // Wind gets an additional rotating ring

  if (nature === "wind") {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.035, 6, 20),
      new THREE.MeshBasicMaterial({
        color: 0xcaffdd,
      })
    );

    group.add(ring);
  }

  return group;
}

// =============================================
// 7. HP SYSTEM
// =============================================

function updateArenaHP() {
  if (arenaEnemyHPText) {
    arenaEnemyHPText.textContent = arenaEnemyHP.toString();
  }

  if (arenaHealthFill) {
    arenaHealthFill.style.width = arenaEnemyHP + "%";
  }
}

// =============================================
// 8. CLEAN UP PROJECTILE
// =============================================

function removeArenaProjectile() {
  if (arenaProjectile === null) {
    return;
  }

  arenaScene.remove(arenaProjectile);

  arenaProjectile.traverse(function (object) {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();

      if (Array.isArray(object.material)) {
        object.material.forEach(function (material) {
          material.dispose();
        });
      } else {
        object.material.dispose();
      }
    }
  });

  arenaProjectile = null;
}

// =============================================
// 9. IMPACT EFFECT
// =============================================

function createImpactEffect(color: number) {
  if (impactEffect !== null) {
    arenaScene.remove(impactEffect);

    impactEffect.geometry.dispose();

    (impactEffect.material as THREE.Material).dispose();
  }

  const geometry = new THREE.SphereGeometry(0.5, 12, 12);

  const material = new THREE.MeshBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.8,
  });

  impactEffect = new THREE.Mesh(geometry, material);

  impactEffect.position.copy(projectileTarget);

  arenaScene.add(impactEffect);

  impactTime = 1;

  dummyShake = 0.3;
}

// =============================================
// 10. ATTACK SYSTEM
// =============================================

function arenaAttack() {
  // Restart training after victory

  if (arenaEnemyHP <= 0) {
    arenaEnemyHP = 100;

    updateArenaHP();

    if (arenaStatus) {
      arenaStatus.textContent = "Training restarted!";
    }

    if (arenaAttackButton) {
      arenaAttackButton.textContent = "Use Jutsu";
    }

    return;
  }

  // Prevent multiple projectiles

  if (arenaProjectile !== null) {
    return;
  }

  // Get the created jutsu's nature

  currentNature = createdJutsu ? createdJutsu.nature : selectedNature || "fire";

  // Calculate damage using hand signs

  currentDamage = createdJutsu
    ? Math.min(45, 20 + createdJutsu.handSigns.length * 5)
    : 25;

  // Create elemental projectile

  arenaProjectile = createElementalProjectile(currentNature);

  arenaProjectile.position.set(0, 0, 6);

  arenaScene.add(arenaProjectile);

  // Calculate projectile direction

  projectileDirection
    .copy(projectileTarget)
    .sub(arenaProjectile.position)
    .normalize();

  if (arenaStatus) {
    arenaStatus.textContent = createdJutsu
      ? createdJutsu.name + " launched!"
      : currentNature.toUpperCase() + " attack launched!";
  }

  if (arenaAttackButton) {
    arenaAttackButton.disabled = true;
  }
}

// ATTACK BUTTON EVENT

if (arenaAttackButton) {
  arenaAttackButton.addEventListener("click", arenaAttack);
}

// =============================================
// 11. ANIMATION LOOP
// =============================================

function animateArena() {
  requestAnimationFrame(animateArena);

  // Dummy idle movement

  dummy.rotation.y = Math.sin(Date.now() * 0.001) * 0.08;

  // Dummy hit reaction

  if (dummyShake > 0) {
    dummy.rotation.z = Math.sin(Date.now() * 0.05) * dummyShake;

    dummyShake *= 0.85;
  } else {
    dummy.rotation.z = 0;
  }

  // Projectile movement

  if (arenaProjectile !== null) {
    arenaProjectile.position.addScaledVector(projectileDirection, 0.22);

    // Rotate projectile

    arenaProjectile.rotation.x += 0.08;

    arenaProjectile.rotation.y += 0.08;

    // Collision check

    if (arenaProjectile.position.distanceTo(projectileTarget) < 0.35) {
      removeArenaProjectile();

      // Damage enemy

      arenaEnemyHP -= currentDamage;

      if (arenaEnemyHP < 0) {
        arenaEnemyHP = 0;
      }

      updateArenaHP();

      // Impact effect

      const impactColors: { [key: string]: number } = {
        fire: 0xff4422,
        water: 0x2288ff,
        wind: 0x88ffbb,
        earth: 0x996633,
        lightning: 0xffff33,
      };

      createImpactEffect(impactColors[currentNature] || 0xff4422);

      // Victory

      if (arenaEnemyHP === 0) {
        if (arenaStatus) {
          arenaStatus.textContent = "VICTORY! Training dummy defeated!";
        }

        if (arenaAttackButton) {
          arenaAttackButton.textContent = "Train Again";

          arenaAttackButton.disabled = false;
        }
      } else {
        if (arenaStatus) {
          arenaStatus.textContent =
            "Direct hit! " + currentDamage + " damage dealt!";
        }

        if (arenaAttackButton) {
          arenaAttackButton.disabled = false;
        }
      }
    }
  }

  // Impact animation

  if (impactEffect !== null) {
    impactEffect.scale.multiplyScalar(1.08);

    impactTime -= 0.06;

    (impactEffect.material as THREE.MeshBasicMaterial).opacity = Math.max(
      0,
      impactTime * 0.8
    );

    if (impactTime <= 0) {
      arenaScene.remove(impactEffect);

      impactEffect.geometry.dispose();

      (impactEffect.material as THREE.Material).dispose();

      impactEffect = null;
    }
  }

  // Render

  arenaRenderer.render(arenaScene, arenaCamera);
}

animateArena();

// =============================================
// 12. RESPONSIVE RENDERING
// =============================================

function resizeArena() {
  if (!arenaCanvas) {
    return;
  }

  const width = arenaCanvas.clientWidth || 700;

  const height = arenaCanvas.clientHeight || 400;

  arenaRenderer.setSize(width, height);

  arenaCamera.aspect = width / height;

  arenaCamera.updateProjectionMatrix();
}

// =============================================
// 13. NAVIGATION
// =============================================

if (enterArena) {
  enterArena.addEventListener("click", function () {
    if (creatorScreen) {
      creatorScreen.style.display = "none";
    }

    if (arenaScreen) {
      arenaScreen.style.display = "block";
    }

    resizeArena();
  });
}

if (returnCreator) {
  returnCreator.addEventListener("click", function () {
    if (arenaScreen) {
      arenaScreen.style.display = "none";
    }

    if (creatorScreen) {
      creatorScreen.style.display = "block";
    }
  });
}

// Browser resize

window.addEventListener("resize", function () {
  if (arenaScreen && arenaScreen.style.display !== "none") {
    resizeArena();
  }
});
