const restartButton = document.getElementById("restartButton");

if (restartButton) {
restartButton.addEventListener("click", () => {

    if (restartButton.disabled) {
        return;
    }

    // Evita múltiples clics
    restartButton.disabled = true;

    // Animación de salida
    document.body.style.transition = "opacity 0.7s ease";
    document.body.style.opacity = "0";

    // Regresa a la página principal
    setTimeout(() => {
        window.location.href = "../index.html";
    }, 700);
});

}