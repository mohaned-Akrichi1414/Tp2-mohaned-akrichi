
const div = document.querySelector("#maDiv");
const boutonModifierTexte = document.querySelector("#modifierTexte");

boutonModifierTexte.onclick = function () {
  div.innerText = "text2";
};


const paragraphe = document.createElement("p");
paragraphe.textContent = "bonjour";
div.appendChild(paragraphe);


const boutonConsole = document.createElement("button");
boutonConsole.textContent = "click";
document.body.appendChild(boutonConsole);

boutonConsole.onclick = function () {
  console.log("c bon");
};


const boutonChangerStyle = document.querySelector("#changerStyle");

boutonChangerStyle.onclick = function () {
  div.style.backgroundColor = "lightblue";
  div.style.fontSize = "20px";
  div.style.color = "darkblue";
};


const boutonEvenement = document.querySelector("#monBouton");

boutonEvenement.onclick = function () {
  div.innerText = "Le texte a changé via l'événement !";
};
