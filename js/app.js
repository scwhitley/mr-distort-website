// Set year in footer
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

// Optional: remember if user entered once
const enterBtn = document.getElementById("enterBtn");
if (enterBtn) {
  enterBtn.addEventListener("click", () => {
    localStorage.setItem("md_entered", "1");
  });

  // If you want auto-skip landing for returning visitors, uncomment:
  // if (localStorage.getItem("md_entered") === "1") {
  //   window.location.href = "portal.html";
  // }
}
