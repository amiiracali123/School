
// ==================== QUESTION 1 ====================
let mainTitle = document.getElementById("mainTitle");
mainTitle.innerText = "Welcome to JavaScript DOM";


// ==================== QUESTION 2 ====================
let introText = document.getElementById("introText");
introText.textContent = "Practice DOM manipulation today.";


// ==================== QUESTION 3 ====================
let messageBox = document.getElementById("messageBox");
messageBox.innerHTML = "<strong>Learning JavaScript is fun!</strong>";


// ==================== QUESTION 4 ====================
let learnLink = document.getElementById("learnLink");
learnLink.setAttribute("class", "highlight");


// ==================== QUESTION 5 ====================
let link = document.getElementById("learnLink");
let linkText = document.getElementById("linkText");
linkText.innerText = link.getAttribute("href");


// ==================== QUESTION 6 ====================
let aboutText = document.getElementById("aboutText");
aboutText.style.color = "blue";


// ==================== QUESTION 7 ====================
let noticeBox = document.getElementById("noticeBox");
noticeBox.style.backgroundColor = "lightgreen";


// ==================== QUESTION 8 ====================
let cards = document.getElementsByClassName("card");

for (let i = 0; i < cards.length; i++) {
    cards[i].style.border = "3px dashed black";
}


// ==================== QUESTION 9 ====================
let headings = document.getElementsByTagName("h2");

for (let i = 0; i < headings.length; i++) {
    headings[i].style.fontStyle = "italic";
}


// ==================== QUESTION 10 ====================
let firstSkill = document.querySelector(".skill");
firstSkill.style.color = "red";


// ==================== QUESTION 11 ====================
let allSkills = document.querySelectorAll(".skill");

allSkills.forEach(function(skill) {
    skill.style.margin = "10px";
});


// ==================== QUESTION 12 ====================
let python = document.createElement("li");
python.innerText = "Python";

let skillList = document.getElementById("skillList");
skillList.appendChild(python);


// ==================== QUESTION 13 ====================
let noteBox = document.getElementById("noteBox");
let oldNote = document.getElementById("oldNote");

noteBox.removeChild(oldNote);


// ==================== QUESTION 14 ====================
let updateBox = document.getElementById("updateBox");
let oldMessage = document.getElementById("oldMessage");

let newMessage = document.createElement("p");
newMessage.innerText = "Registration is now open.";

updateBox.replaceChild(newMessage, oldMessage);


// ==================== QUESTION 15 ====================
let git = document.createElement("li");
git.innerText = "Git";

let skillList2 = document.getElementById("skillList");
let cssSkill = document.getElementById("cssSkill");

skillList2.insertBefore(git, cssSkill);


// ==================== QUESTION 16 ====================
let messageBox2 = document.getElementById("messageBox");
let linkText2 = document.getElementById("linkText");

linkText2.textContent = messageBox2.innerHTML;


// ==================== QUESTION 17 ====================
let learnLink2 = document.getElementById("learnLink");
learnLink2.style.textDecoration = "none";


// ==================== QUESTION 18 ====================
let firstParagraph = document.querySelector("p");
firstParagraph.innerText = "Welcome, web developers!";


// ==================== QUESTION 19 ====================
let allCards = document.querySelectorAll("div.card");

allCards.forEach(function(card) {
    card.style.backgroundColor = "lightblue";
});


// ==================== QUESTION 20 ====================
let paragraphs = document.getElementsByTagName("p");

for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.margin = "10px";
}


// ==================== QUESTION 21 ====================
let newParagraph = document.createElement("p");
newParagraph.innerText = "We offer beginner-friendly courses.";

let aboutSection = document.getElementById("aboutSection");
aboutSection.appendChild(newParagraph);


// ==================== QUESTION 22 ====================
let jsSkill = document.getElementById("jsSkill");
jsSkill.remove();


// ==================== QUESTION 23 ====================
let firstCard = document.querySelector("div.card");
firstCard.remove();


// ==================== QUESTION 24 ====================
let htmlSkill = document.getElementById("htmlSkill");
let webDesign = document.createElement("li");

webDesign.innerText = "Web Design";

let skillList3 = document.getElementById("skillList");
skillList3.replaceChild(webDesign, htmlSkill);


// ==================== QUESTION 25 ====================
let updateBox3 = document.getElementById("updateBox");
let oldMessage3 = document.getElementById("oldMessage");

let important = document.createElement("p");
important.innerText = "Important update!";

updateBox3.insertBefore(important, oldMessage3);