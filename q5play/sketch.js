import callByInterval from "./utils.js";

await Canvas(800, 600);

world.gravity.y = 16;

const PLAYER_SCALE = 4;

let player = new Sprite(); // Spielobjekt mit physikalischen Eigenschaften
player.y = 100;
player.x = 0;
player.bounciness = 0.4;
player.mass = 4;
player.debug = true;
player.rotationLock = true;
player.width = 10;
player.height = 34;
player.addAni("./assets/RUN.png", 10, "96x96");
player.addAni("./assets/IDLE.png", 10, "96x96");
player.scale = PLAYER_SCALE;

//Boden
const ground = new Sprite(); // new: erstelle ein Objekt vom Typ Sprite
ground.x = 0;
ground.y = 260;
ground.width = 600;
ground.height = 20;
ground.physics = STATIC;

let platformSpawnTime = 2000;

const platforms = new Group();

q5.update = function () {
  background("skyblue");
  // displayMode(NORMAL, PIXELATED, 4);

  camera.x = player.x;
  camera.y = player.y - 140;

  // Spielersteuerung
  if (kb.presses("up")) player.vel.y = -10;

  if (kb.pressing("left")) {
    player.vel.x = -5;
    player.changeAni("RUN");
    player.scale.x = -PLAYER_SCALE;
  } else if (kb.pressing("right")) {
    player.vel.x = 5;
    player.changeAni("RUN");
    player.scale.x = PLAYER_SCALE;
  } else {
    player.vel.x = 0;
    player.changeAni("IDLE");
    player.scale = PLAYER_SCALE;
  }

  // Lasse PLattformen alle 2 Sekunden spawnen
  //callByInterval(spawnBoxes, 1000);

  // Alte Plattformen entfernen
  for (let platform of platforms) {
    if (platform.collides(player)) {
      platform.physics = DYNAMIC;
    }

    if (platform.x < -600) {
      platform.delete();
    }
  }
};

function spawnBoxes() {
  for (let i = 0; i < 10; i++) {
    const box = new Sprite(); // new: erstelle ein Objekt vom Typ Sprite
    box.x = random(-400, 400);
    box.y = random(-400, -600);
    box.width = 40;
    box.height = 40;
    box.color = "black";
  }
}

// let platform = new platforms.Sprite();
// platform.x = 400;
// platform.y = random(-400, 400);
// platform.width = random(20, 200);
// platform.height = 20;
// platform.rotation = 0;
// platform.physics = KINEMATIC;
// platform.vel.x = -4;
