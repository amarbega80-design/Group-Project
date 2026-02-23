function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

function enrollCourse(courseName) {
    alert("You have successfully enrolled in " + courseName + "!");
}

function submitForm(event) {
    event.preventDefault();
    alert("Thank you! Your message has been sent.");
}

const chat = document.getElementById("dsbotChat");
const messages = document.getElementById("messages");
const userInput = document.getElementById("userInput");

const knowledge = [
  {
    keywords: ["digital school", "what is", "what does it do"],
    answer:
      "Digital School is a private company focused on training and educating children and teenagers (ages 8-18) in technology and programming.\n\n" +
      "With the motto “Improvise CODE Overcome”, the vision of Digital School is to equip children and teenagers with the necessary skills to succeed in today's world, where every profession is connected to digital skills.\n\n" +
      "The main focus at Digital School is teaching programming logic so that young programmers become independent in any programming language they may use in the future."
  },
  {
    keywords: ["hello", "hi", "hey"],
    answer: "Hello!  How can I help you?"
  },
  {
    keywords: ["who are you", "what are you"],
    answer: "I am DS Bot, the assistant of Digital School."
  },
  {
    keywords: ["what do you do", "what can you do"],
    answer: "I am DS Bot, the assistant of Digital School, and I can help you navigate the Digital School website."
  },

 
  {
    keywords: ["when does it start", "start date", "when does the course start"],
    answer: "Courses start every month. For exact dates, please contact Digital School via phone or email."
  },
  {
    keywords: ["how much does it cost", "price", "cost", "how much do i pay"],
    answer: "The price depends on the course level and schedule. Please contact Digital School for detailed pricing information."
  },
  {
    keywords: ["how do i register", "registration", "sign up"],
    answer: "To register, please fill out the registration form on the website or contact Digital School directly."
  },
  {
    keywords: ["age", "how old", "8-18", "ages"],
    answer: "Our programs are designed for children and teenagers aged 8 to 18."
  },
  {
    keywords: ["schedule", "time", "timetable", "hours"],
    answer: "Schedules depend on age groups and course levels. Please contact Digital School for exact schedules."
  },
  {
    keywords: ["where are you located", "address", "location", "where are you"],
    answer: "Digital School is located at [ADD YOUR ADDRESS HERE]. Please contact us for directions."
  },
  {
    keywords: ["contact", "phone number", "email", "telephone"],
    answer: "Contact us: Phone: [ADD PHONE NUMBER] | Email: [ADD EMAIL ADDRESS]."
  },
  {
    keywords: ["what do we learn", "what do you teach", "programming"],
    answer: "We teach programming logic, Scratch, Python, Web Development, and many other technology topics for children and teenagers."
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

  let reply = "Sorry, I don't know the answer to that. But I can help you with information about Digital School.";

 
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
