const contentHeading = document.getElementById("content-heading");
const contentBody = document.getElementById("content-body");
const riddleAnswerEl = document.getElementById("riddle-answer");

let currentType = null;
let riddleRevealed = false;

const jokes = [
  "Why don't scientists trust atoms? Because they make up everything!",
  "Why did the scarecrow win an award? He was outstanding in his field!",
  "Why don't eggs tell jokes? They'd crack each other up!",
  "What do you call a bear with no teeth? A gummy bear!",
  "Why did the bicycle fall over? Because it was two-tired!",
];

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
];

const riddles = [
  { question: "What has keys but can't open locks?", answer: "A piano." },
  { question: "What gets wetter the more it dries?", answer: "A towel." },
  { question: "I speak without a mouth and hear without ears. I have no body but come alive with wind. What am I?", answer: "An echo." },
  { question: "The more you take, the more you leave behind. What am I?", answer: "Footsteps." },
  { question: "What can you break without touching it?", answer: "A promise." },
];

// ✅ Meme Generator using API
const showMeme = async () => {
  currentType = "meme";
  riddleAnswerEl.hidden = true;
  riddleRevealed = false;

  contentHeading.textContent = "Memes";
  contentHeading.hidden = false;

  contentBody.innerHTML = `<p>Loading meme...</p>`;

  try {
    const response = await fetch("https://meme-api.com/gimme");
    const data = await response.json();

    contentBody.innerHTML = `
      <img src="${data.url}" alt="meme">
      <p><b>${data.title}</b></p>
    `;
  } catch (error) {
    contentBody.innerHTML = `<p>❌ Failed to load meme. Try again!</p>`;
  }
};

const showJoke = () => {
  currentType = "joke";
  riddleAnswerEl.hidden = true;
  riddleRevealed = false;

  contentHeading.textContent = "Jokes";
  contentHeading.hidden = false;

  const joke = jokes[Math.floor(Math.random() * jokes.length)];
  contentBody.innerHTML = `<p>${joke}</p>`;
};

const showQuote = () => {
  currentType = "quote";
  riddleAnswerEl.hidden = true;
  riddleRevealed = false;

  contentHeading.textContent = "Quotes";
  contentHeading.hidden = false;

  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  contentBody.innerHTML = `
    <blockquote>${quote.text}</blockquote>
    <cite>— ${quote.author}</cite>
  `;
};

const showRiddle = () => {
  currentType = "riddle";
  riddleRevealed = false;

  contentHeading.textContent = "Riddles";
  contentHeading.hidden = false;

  const riddle = riddles[Math.floor(Math.random() * riddles.length)];
  contentBody.innerHTML = `<p class="riddle-question">${riddle.question}</p>`;

  riddleAnswerEl.textContent = riddle.answer;
  riddleAnswerEl.hidden = true;
};

const revealAnswers = () => {
  if (currentType !== "riddle") {
    alert("You need to generate a riddle first.");
    return;
  }

  if (riddleRevealed) {
    alert("The answer is already revealed.");
    return;
  }

  riddleAnswerEl.hidden = false;
  riddleRevealed = true;
};

// Intro animation
const introText = document.getElementById("intro-text");
if (introText) introText.classList.add("intro-visible");

const introMessages = [
  "Choose an action to get started.",
  "Pick a button → meme, joke, quote, or riddle.",
  "Need a laugh? Try Tell Me a Joke.",
  "In the mood for wisdom? Hit Random Quote.",
  "Riddle me — then reveal the answer when you're ready.",
  "Your next dose of fun is one click away.",
];

let introIndex = 0;

let introInterval = setInterval(() => {
  if (!introText || !introText.parentNode) {
    clearInterval(introInterval);
    return;
  }

  introText.classList.remove("intro-visible");

  setTimeout(() => {
    if (!introText.parentNode) return;

    introIndex = (introIndex + 1) % introMessages.length;
    introText.textContent = introMessages[introIndex];
    introText.classList.add("intro-visible");
  }, 320);
}, 2600);
