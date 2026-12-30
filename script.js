let xp = 0;
let gold = 50;
let health = 100;
let maxHealth = 100;

let fighting;
let monsterHealth;
let inventory = ["stick"];

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");

const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");

const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");

// A small, reversible location navigator; combat and economy remain unfinished.
const buttons = [button1, button2, button3];
const locations = {
  town: {
    story: "The town square is quiet. Where do you want to go?",
    paths: [["Go to store", "store"], ["Go to cave", "cave"], ["Fight dragon", "dragon"]]
  },
  store: {
    story: "You arrive at the store. Buying and selling are not implemented yet.",
    paths: [["Return to town", "town"], ["Go to cave", "cave"]]
  },
  cave: {
    story: "The cave is dark. The path to the town is still open.",
    paths: [["Return to town", "town"], ["Go to store", "store"]]
  },
  dragon: {
    story: "You reach the dragon's lair. Combat is not implemented yet.",
    paths: [["Return to town", "town"]]
  }
};

function navigate(id) {
  const location = locations[id];
  if (!location) return;
  text.textContent = location.story;
  buttons.forEach((button, index) => {
    const path = location.paths[index];
    button.hidden = !path;
    button.disabled = !path;
    button.textContent = path ? path[0] : "";
    button.onclick = path ? () => navigate(path[1]) : null;
  });
  buttons[0].focus();
}

// Preserve the existing welcome screen until the player chooses a location.
locations.town.paths.forEach(([label, id], index) => {
  buttons[index].textContent = label;
  buttons[index].onclick = () => navigate(id);
});
