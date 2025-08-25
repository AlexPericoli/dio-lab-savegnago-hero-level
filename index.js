const heroName = "Naruto Uzumaki";
const heroXP = 10001;
let heroLevel = "";

switch (true) {
  case heroXP < 1000:
    heroLevel = "Ferro";
    break;

  case heroXP > 1000 && heroXP < 2001:
    heroLevel = "Bronze";
    break;

  case heroXP > 1000 && heroXP <= 2000:
    heroLevel = "Bronze";
    break;

  case heroXP > 2000 && heroXP <= 5000:
    heroLevel = "Prata";
    break;

  case heroXP > 6000 && heroXP <= 7000:
    heroLevel = "Ouro";
    break;

  case heroXP > 7000 && heroXP <= 8000:
    heroLevel = "Platina";
    break;

  case heroXP > 8000 && heroXP <= 9000:
    heroLevel = "Ascendente";
    break;

  case heroXP > 9000 && heroXP <= 10000:
    heroLevel = "Imortal";
    break;

  case heroXP >= 10000:
    heroLevel = "Radiante";
    break;
}

console.log(`O herói de nome **${heroName}** está no nível **${heroLevel}**`);
