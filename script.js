/* ACA IRA EL CODIGO PARA ABRIR EL PANEL DE SUGERENCIA xd */
console.log("JS cargado");

const btn = document.getElementById("suggestionsBtn");
const panel = document.getElementById("suggestionsPanel");

btn.addEventListener("click", () => {
    panel.classList.toggle("show");
});

// =========================
// MODO OSCURO
// =========================

const darkModeBtn = document.getElementById("darkModeBtn");

// Comprobar si el usuario ya tenía activado el modo oscuro
if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");

    if (darkModeBtn) {
        darkModeBtn.textContent = "☀️";
    }
}


// Activar / desactivar
if (darkModeBtn) {

    darkModeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("darkMode", "enabled");

            darkModeBtn.textContent = "☀️";

        } else {

            localStorage.setItem("darkMode", "disabled");

            darkModeBtn.textContent = "🌙";

        }

    });

}

// =========================
// DONACIONES
// =========================

const donateBtn = document.getElementById("donateBtn");
const donationModal = document.getElementById("donationModal");
const closeDonation = document.getElementById("closeDonation");

if (donateBtn && donationModal) {

    donateBtn.addEventListener("click", () => {
        donationModal.classList.add("show");
    });

}

if (closeDonation && donationModal) {

    closeDonation.addEventListener("click", () => {
        donationModal.classList.remove("show");
    });

}

if (donationModal) {

    donationModal.addEventListener("click", (event) => {

        if (event.target === donationModal) {
            donationModal.classList.remove("show");
        }

    });

}