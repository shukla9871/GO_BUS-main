const busData = [
      { name: "Shukla Travels", type: "AC Sleeper", departure: "06:00 AM", arrival: "18:30 PM", price: 950, rating: 4.6, tracking: true },
      { name: "Ashok Travels", type: "Non-AC Seater", departure: "07:30 AM", arrival: "17:45 PM", price: 1020, rating: 4.1, tracking: false },
      { name: "Raj Kalpana Travels", type: "AC Sleeper", departure: "09:00 AM", arrival: "13:15 PM", price: 1090, rating: 4.7, tracking: true },
      { name: "Gola Bus Service", type: "AC Sleeper", departure: "10:15 AM", arrival: "14:30 PM", price: 810, rating: 4.3, tracking: true },
      { name: "Intercity Travels", type: "Non-AC Sleeper", departure: "11:45 AM", arrival: "16:00 PM", price: 740, rating: 4.2, tracking: false },
      { name: "SBT Express", type: "AC Seater", departure: "01:00 PM", arrival: "20:15 PM", price: 970, rating: 4.8, tracking: true },
      { name: "Kalpana Travels", type: "AC Sleeper", departure: "02:30 PM", arrival: "18:45 PM", price: 1199, rating: 4.5, tracking: false },
      { name: "RS Yadav Travels", type: "AC Sleeper", departure: "04:00 PM", arrival: "23:15 PM", price: 940, rating: 4.9, tracking: true },
      { name: "Laxmi Holidays", type: "AC Seater", departure: "05:15 PM", arrival: "21:30 PM", price: 560, rating: 4.0, tracking: false },
      { name: "Zing Bus Service", type: "Non-AC Sleeper", departure: "06:30 PM", arrival: "04:45 AM", price: 1030, rating: 4.6, tracking: true },
      { name: "National Travels", type: "AC Sleeper", departure: "08:00 PM", arrival: "12:30 AM", price: 1550, rating: 4.7, tracking: true },
      { name: "Greenline Travels", type: "AC Seater", departure: "09:30 PM", arrival: "10:45 AM", price: 1180, rating: 4.2, tracking: false },
    ];

const urlParams = new URLSearchParams(window.location.search);
const from = urlParams.get("from") || "Chennai";
const to = urlParams.get("to") || "Bangalore";
const date = urlParams.get("date") || new Date().toISOString().split('T')[0];

document.getElementById("route-subheading").textContent = `Showing buses from ${from} → ${to} on ${date}`;

const container = document.getElementById("busCardsContainer");

function renderBuses(filterType = null) {
  container.innerHTML = "";

  const filtered = busData.filter(bus => {
    if (!filterType) return true;
    if (filterType === "AC") return bus.type.includes("AC");
    if (filterType === "Sleeper") return bus.type.includes("Sleeper");
    if (filterType === "Seater") return bus.type.includes("Seater");
    return true;
  });

  filtered.forEach(bus => {
    const card = document.createElement("div");
    card.className = "bus-card";
    card.innerHTML = `
      <div class="bus-info">
        <h3>${bus.name}</h3>
        <p><i class="fa-solid fa-bus"></i> ${bus.type}</p>
        <p><i class="fa-regular fa-clock"></i> ${bus.departure} → ${bus.arrival}</p>
      </div>
      <div class="bus-actions">
        <h4>₹${bus.price}</h4>
        <a href="seat.html"><button>View Seats</button></a>
      </div>
    `;
    container.appendChild(card);
  });
}

renderBuses();

document.getElementById("acFilter").addEventListener("change", (e) => {
  renderBuses(e.target.checked ? "AC" : null);
});
document.getElementById("sleeperFilter").addEventListener("change", (e) => {
  renderBuses(e.target.checked ? "Sleeper" : null);
});
document.getElementById("seaterFilter").addEventListener("change", (e) => {
  renderBuses(e.target.checked ? "Seater" : null);
});
