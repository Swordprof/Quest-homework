//  The avatar
const username = "Sword";
let health = 100;
let coins = 30;

const userstatus = health < 1 ? "Dead" : "Alive";

console.log(`${coins} ${coins === 1 ? "coin" : "coins"}`);

// Action menu


 let action = prompt(" Attack, Defend, Run");
switch (Attack) {
  case "Attack":
    case "A":
    console.log("swing your sword!");
    break;
  case "Defend":
    case "D":
    console.log("Parry the hit!");
    break;
  case "Run":
      case "R":
    console.log("Run away!");
    break;
  default:
    console.log("You do nothing.");
}

 
