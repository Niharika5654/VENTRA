const events = [
  {
    name: "CodeFest 2026",
    category: "Technical",
    icon: "💻",
    date: "18 December 2026",
    description: "Showcase your coding and problem-solving skills.",
  },
  {
    name: "Dance Mania",
    category: "Cultural",
    icon: "💃",
    date: "19 December 2026",
    description: "Celebrate music, dance and creativity.",
  },
  {
    name: "Sports Carnival",
    category: "Sports",
    icon: "🏆",
    date: "20 December 2026",
    description: "Compete, play and show your team spirit.",
  },
  {
    name: "Tech Quiz",
    category: "Technical",
    icon: "🧠",
    date: "21 December 2026",
    description: "Challenge your technical knowledge.",
  },
  {
    name: "Battle of Bands",
    category: "Cultural",
    icon: "🎸",
    date: "22 December 2026",
    description: "Experience music and amazing performances.",
  },
  {
    name: "Football League",
    category: "Sports",
    icon: "⚽",
    date: "23 December 2026",
    description: "Bring your energy to the football field.",
  },
];

const eventGrid = document.getElementById("eventGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";

function displayEvents() {
  const searchText = searchInput.value.toLowerCase();

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;

    const matchesSearch = event.name.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  eventGrid.innerHTML = "";

  if (filteredEvents.length === 0) {
    eventGrid.innerHTML = '<p class="no-events">No events found!</p>';
    return;
  }

  filteredEvents.forEach((event) => {
    eventGrid.innerHTML += `
            <div class="event-card">
                <div class="event-image">${event.icon}</div>

                <div class="event-info">
                    <span class="event-category">
                        ${event.category}
                    </span>

                    <h3>${event.name}</h3>

                    <p>📅 ${event.date}</p>
                    <p>${event.description}</p>

                    <a href="#registrations" class="register-btn">
                        Register Now →
                    </a>
                </div>
            </div>
        `;
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    displayEvents();
  });
});

searchInput.addEventListener("input", displayEvents);

displayEvents();

const eventSelect = document.getElementById("eventSelect");
const registrationForm = document.getElementById("registrationForm");
const registrationList = document.getElementById("registrationList");
const formMessage = document.getElementById("formMessage");

// Add events to dropdown
events.forEach((event) => {
  const option = document.createElement("option");
  option.value = event.name;
  option.textContent = event.name;
  eventSelect.appendChild(option);
});

// Get saved registrations
function getRegistrations() {
  return JSON.parse(localStorage.getItem("ventraRegistrations")) || [];
}

// Display registrations
function displayRegistrations() {
  const registrations = getRegistrations();

  registrationList.innerHTML = "";

  if (registrations.length === 0) {
    registrationList.innerHTML =
      "<p>No registrations yet. Explore events and register!</p>";
    return;
  }

  registrations.forEach((registration) => {
    registrationList.innerHTML += `
            <div class="registration-card">
                <h3>${registration.event}</h3>
                <p><strong>Name:</strong> ${registration.name}</p>
                <p><strong>Roll No:</strong> ${registration.roll}</p>
                <p><strong>Registration ID:</strong> ${registration.id}</p>
                <p><strong>Status:</strong> Confirmed ✓</p>
            </div>
        `;
  });
}

// Submit registration form
registrationForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const roll = document.getElementById("rollNumber").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const selectedEvent = eventSelect.value;

  if (!name || !roll || !email || !selectedEvent) {
    formMessage.textContent = "Please fill all fields.";
    return;
  }

  const registrations = getRegistrations();

  const alreadyRegistered = registrations.some(
    (registration) =>
      registration.roll.toLowerCase() === roll.toLowerCase() &&
      registration.event === selectedEvent,
  );

  if (alreadyRegistered) {
    formMessage.textContent = "You have already registered for this event!";
    return;
  }

  const newRegistration = {
    id: "VEN" + Date.now(),
    name: name,
    roll: roll,
    email: email,
    event: selectedEvent,
  };

  registrations.push(newRegistration);

  localStorage.setItem("ventraRegistrations", JSON.stringify(registrations));

  formMessage.textContent =
    "Registration successful! Your ID: " + newRegistration.id;

  formMessage.style.color = "green";

  registrationForm.reset();

  displayRegistrations();
});

// Show saved registrations on page load
displayRegistrations();

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("contactName").value.trim();

  const status = document.getElementById("contactStatus");

  status.textContent =
    "Thank you, " + name + "! Your message has been received.";

  status.style.color = "green";

  contactForm.reset();
});

// ===== CONTACT FORM =====

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    const status = document.getElementById("contactStatus");

    status.textContent = `Thank you, ${name}! Your message has been received.`;

    contactForm.reset();
});
