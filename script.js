// Sample data: replace with real professionals later
const pros = [
  { name: "Ram Bahadur", job: "Plumber", area: "Koteshwor", rating: 4.8 },
  { name: "Anita Gurung", job: "Electrician", area: "Baneshwor", rating: 4.9 },
  { name: "Suman Tamang", job: "Carpenter", area: "Kalanki", rating: 4.6 },
  { name: "Kiran Shrestha", job: "Painter", area: "Thamel", rating: 4.7 },
  { name: "Deepak Rai", job: "Plumber", area: "Lazimpat", rating: 4.5 },
  { name: "Mina Karki", job: "Electrician", area: "Patan", rating: 4.8 }
];

const proList = document.getElementById("proList");
const filters = document.getElementById("filters");
const form = document.getElementById("requestForm");
const errorBox = document.getElementById("error");
const successBox = document.getElementById("success");

function showPros(filter) {
  const list = filter === "all" ? pros : pros.filter(p => p.job === filter);
  proList.innerHTML = list.map(p => `
    <article class="pro">
      <h3>${p.name}</h3>
      <span class="job">${p.job}</span>
      <span class="meta">${p.area} · Rated ${p.rating}/5</span>
      <button data-job="${p.job}">Request ${p.name.split(" ")[0]}</button>
    </article>`).join("");
}

filters.addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  showPros(chip.dataset.filter);
});

proList.addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.getElementById("service").value = btn.dataset.job;
  document.getElementById("request").scrollIntoView({ behavior: "smooth" });
  document.getElementById("name").focus();
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const details = document.getElementById("details").value.trim();

  successBox.hidden = true;
  if (!name || !phone || !service || !details) {
    errorBox.textContent = "Please fill in every field.";
    return;
  }
  if (!/^\d{10}$/.test(phone)) {
    errorBox.textContent = "Enter a 10-digit phone number.";
    return;
  }
  errorBox.textContent = "";
  successBox.textContent = `Thanks ${name}! Your ${service.toLowerCase()} request was sent. We'll call you on ${phone}.`;
  successBox.hidden = false;
  form.reset();
});

showPros("all");
