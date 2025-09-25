// DATATYPER:
string = "Julie";
number = 15;
boolean = true;

// VARIABLER
const userName = "Julie";
let userAge = 14;


// LOGGE
console.log(`Username is: ${userName}. Userage is: ${userAge}.`);
console.log("Username is: " + userName + "Userage is: " + userAge + ".");

// Hente et element = Hente
const hamburgerImg = document.querySelector("#hamburgerImg");

// Alternativ 1:
// Ha en funksjon = Modifiserer
// Laget en funksjon som henter navList-elementet og bytter klassenavn for synlig/usynlig
function hamburgerToggle() {
  console.log("Hi from hamburgerToggle");

  const navListElement = document.querySelector(".navList"); // Bevist brukt klasse for kun et element med det klassenavnet
  console.log(navListElement);

  // Metode 1: Skrive CSS i JS som blir inline-CSS
  navListElement.style.display = "flex";
  navListElement.style.flexDirection = "column";

  // Metode 2: Endre aktivt klassenavn via external-CSS fil
  /*navListElement.classList.add("show");
  navListElement.classList.remove("hidden");*/
}

// Aktiverer en funksjon = Sender
hamburgerImg.addEventListener("click", hamburgerToggle);

// Alternativ 2:
/*
hamburgerImg.addEventListener("click", function () {
  console.log("Hi from hamburgerToggle");

  const navListElement = document.querySelector(".navList"); // Bevist brukt klasse for kun et element med det klassenavnet
  console.log(navListElement);

  // Metode 1: Skrive CSS i JS som blir inline-CSS
  navListElement.style.display = "flex";
  navListElement.style.flexDirection = "column";
});*/

// Alternativ 3:
/*
hamburgerImg.addEventListener("click", () => {
  console.log("Hi from hamburgerToggle");

  const navListElement = document.querySelector(".navList"); // Bevist brukt klasse for kun et element med det klassenavnet
  console.log(navListElement);

  // Metode 1: Skrive CSS i JS som blir inline-CSS
  navListElement.style.display = "flex";
  navListElement.style.flexDirection = "column";
});*/

//
// ----------------------------------------------------------------------------------------------------------------------
//

// Hente element
const addChange = document.querySelector("#addChange");

// Sette opp en funksjon
function addContent() {
  console.log("Hi from addContent");

  // Hent
  const heading = document.querySelector("#heading");
  console.log(heading);

  const paragraph = document.querySelector("#paragraph");
  console.log(paragraph);

  const textContainer = document.querySelector("#textContainer");
  console.log(textContainer);

  const image = document.querySelector("#image");
  console.log(image);

  // Modifiser
  heading.textContent = "Velkommen til siden";

  paragraph.textContent = "Dette er en paragraf som til slutt skal inneholde mye tekst."

  const newParagraph = document.createElement("p");
  newParagraph.textContent = "Jeg er en paragraf laget i JavaScript."
  console.log(newParagraph);
  newParagraph.className = "blueText";

  image.src = "code.png";
  image.alt = "Placeholder bilde men sendt fra JS";

  // Send
  textContainer.appendChild(newParagraph); // append = nederst
  // textContainer.prepend(newParagraph); // prepend = øverst
}

// addContent();

// Aktivere funksjonen med hendelse
addChange.addEventListener("click", addContent);