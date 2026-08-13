// 1. SELECT ELEMENTS

const card = document.querySelector("#card");
const title = document.querySelector("#title");
const nameInput = document.querySelector("#name");
const count = document.querySelector("#count");
const counter = document.querySelector("#counter");
const highlightBtn = document.querySelector("#highlightBtn");
const feedbackForm = document.querySelector("#feedbackForm");
const msg = document.querySelector("#msg");

// 2. CHANGE CONTENT

title.textContent = "🎓 Student Feedback Form";

// 3. HIGHLIGHT CARD

highlightBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  card.classList.toggle("highlight");
});

// 4. INPUT EVENT - CHARACTER COUNTER

nameInput.addEventListener("input", (e) => {
  const name = e.target.value;

  count.textContent = name.length;

  if (name.length > 15) {
    counter.classList.add("text-danger");
    counter.classList.remove("text-muted");
  } else {
    counter.classList.remove("text-danger");
    counter.classList.add("text-muted");
  }
});

// 5. SUBMIT EVENT

feedbackForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();

  if (name === "") {
    msg.textContent = "Please enter your name";

    msg.classList.add("text-danger");
    msg.classList.remove("text-success");
  } else {
    msg.textContent = `Thank you, ${name}! Your feedback was submitted.`;

    msg.classList.add("text-success");
    msg.classList.remove("text-danger");
  }
});

// 6. EVENT BUBBLING

card.addEventListener("click", () => {
  alert("Card Clicked");
});
