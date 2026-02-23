var slideIndex= 1;



function showSlides(n){
	var i;
	var slides = document.getElementsByClassName("slide");

	for (i = 0; i < slides.length; i++) {
	  slides[i].style.display = "none";  
	}

	if(n > slides.length) {
		slideIndex=1;
	}

	if(n<1){
		slideIndex = slides.length;
	}

	slides[slideIndex-1].style.display = "block";
}

showSlides(1);


function plusSlides(n) {
	slideIndex += n;
	showSlides(slideIndex);
}


setInterval(plusSlides, 3000, 1);















const chat = document.getElementById("dsbotChat");
const messages = document.getElementById("messages");
const userInput = document.getElementById("userInput");

// Knowledge base (inside JS, no data.json)
const knowledge = [
  {
    keywords: ["shkolla digjitale", "cfare eshte", "çfarë është", "qka ban"],
    answer:
      "Shkolla Digjitale është kompani private për trajnimin dhe edukimin e fëmijëve dhe adoleshentëve (8-18 vjeç) në teknologji dhe programim.\n\n" +
      "Me moton “Improvise CODE Overcome” vizioni i Shkollës është të pajisë fëmijët dhe adoleshentët me aftësitë e nevojshme për të pasur sukses në botën e sotme, ku çdo profesion është i ndërlidhur me aftësitë digjitale.\n\n" +
      "Fokusi kryesor në Shkollën Digjitale qëndron në mësimdhënien e logjikës së programimit në mënyrë që programerët e rinj të bëhen të pavarur në çdo gjuhë programimi që do të duhet të përdorin në të ardhmen e tyre."
  },
  {
    keywords: ["pershendetje", "hello", "hi"],
    answer: "Përshëndetje! 👋 Si mund të të ndihmoj?"
  },
  {
    keywords: ["kush je", "qe je", "ti je"],
    answer: "Unë jam DS Bot, asistenti i Shkollës Digjitale."
  },
  {
    keywords: ["qka ban", "qfar bene"],
    answer: "Unë jam DS Bot, asistenti i Shkollës Digjitale dhe mund të të ndihmoj të navigosh në uebfaqen e Shkollës."
  },

  // 🔥 PYETJE BAZE SHTESË
  {
    keywords: ["kur fillon", "data e fillimit", "kur fillojne", "kur fillon kursi"],
    answer: "Kursi fillon çdo muaj. Për datat e sakta, na kontaktoni në numrin ose emailin e Shkollës Digjitale."
  },
  {
    keywords: ["sa kushton", "çmimi", "cmimi", "sa paguaj"],
    answer: "Çmimi varet nga niveli i kursit dhe koha e mësimit. Për paketat dhe ofertat, kontakto Shkollën Digjitale."
  },
  {
    keywords: ["si regjistrohem", "regjistrim", "si te regjistrohem"],
    answer: "Për regjistrim, plotësoni formularin në website ose kontaktoni Shkollën Digjitale në numrin e dhënë."
  },
  {
    keywords: ["sa vite", "mosha", "sa vjeç", "8-18"],
    answer: "Programet tona janë për fëmijë dhe adoleshentë nga 8 deri në 18 vjeç."
  },
  {
    keywords: ["orari", "kur ka orar", "ora", "oraret"],
    answer: "Oraret varen nga grupmoshat dhe niveli. Ju lutem kontaktoni Shkollën Digjitale për oraret e sakta."
  },
  {
    keywords: ["ku jeni", "adresa", "lokacioni", "ku ndodheni"],
    answer: "Shkolla Digjitale ndodhet në [SHTO ADRESËN TUAJ]. Për të marrë drejtimet, kontaktoni Shkollën."
  },
  {
    keywords: ["kontakt", "numri", "email", "telefoni"],
    answer: "Për kontakt: Telefon: [SHTO NUMRIN] | Email: [SHTO EMAILIN]."
  },
  {
    keywords: ["cfare mesojme", "çfarë mësojmë", "cfare mesojme ne", "programimi"],
    answer: "Mësojmë logjikë programimi, Scratch, Python, Web Development dhe shumë tema të tjera teknologjike për fëmijë dhe adoleshentë."
  }
];

function toggleChat() {
  chat.classList.toggle("open");
}

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  setTimeout(() => {
    botReply(text);
  }, 300);
}

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("dsbot-msg", sender === "user" ? "dsbot-user" : "dsbot-bot");
  msg.textContent = text;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function botReply(input) {
  const msg = input.toLowerCase();

  let reply = "Më vjen keq, nuk e di përgjigjen për këtë. Por mund të të ndihmoj për Shkollën Digjitale.";

  // Search knowledge list
  for (let item of knowledge) {
    for (let key of item.keywords) {
      if (msg.includes(key)) {
        reply = item.answer;
        break;
      }
    }
  }

  addMessage(reply, "bot");
}

userInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});


