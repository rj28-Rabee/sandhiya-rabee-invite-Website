// Wedding countdown: 28 January 2027 at 10:15 AM (India Standard Time).
const weddingDate = new Date("2027-01-28T10:15:00+05:30").getTime();

function updateCountdown() {
  const countdown = document.getElementById("countdown");
  const distance = weddingDate - Date.now();

  if (distance <= 0) {
    countdown.innerHTML = '<p class="body-copy">Today is the day! Let’s celebrate love.</p>';
    return;
  }

  const values = [
    Math.floor(distance / (1000 * 60 * 60 * 24)),
    Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    Math.floor((distance % (1000 * 60)) / 1000)
  ];

  ["days", "hours", "minutes", "seconds"].forEach((id, index) => {
    document.getElementById(id).textContent = String(values[index]).padStart(2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);
