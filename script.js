const voterForm = document.getElementById("voterForm");
const voterTable = document.getElementById("voterTable");
const formSection = document.getElementById("formSection");
const tableSection = document.getElementById("tableSection");

let voters = JSON.parse(localStorage.getItem("voters")) || [];

function displayTable() {
  voterTable.innerHTML = "";
  voters.forEach(voter => {
    let row = document.createElement("tr");
    row.innerHTML = `<td>${voter.name}</td><td>${voter.card}</td>`;
    voterTable.appendChild(row);
  });
}

function showForm() {
  formSection.classList.remove("hidden");
  tableSection.classList.add("hidden");
}

function showTable() {
  formSection.classList.add("hidden");
  tableSection.classList.remove("hidden");
  displayTable();
}

voterForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("voterName").value.trim();
  const card = document.getElementById("voterCard").value.trim();
  if (name && card) {
    voters.push({ name, card });
    localStorage.setItem("voters", JSON.stringify(voters));
    voterForm.reset();
    showTable();
  }
});

// 🔹 الباركود
let html5QrCode;
document.getElementById("startScanner").addEventListener("click", () => {
  const reader = document.getElementById("reader");
  reader.classList.remove("hidden");
  if (!html5QrCode) {
    html5QrCode = new Html5Qrcode("reader");
  }
  html5QrCode.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 200 },
    (decodedText) => {
      document.getElementById("voterCard").value = decodedText;
      alert("✅ تم مسح الباركود: " + decodedText);
      html5QrCode.stop().then(() => reader.classList.add("hidden"));
    }
  ).catch(err => console.error("Camera error:", err));
});

// أول تشغيل
if (voters.length > 0) {
  showTable();
}
