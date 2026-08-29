const continueButton = document.getElementById("continueButton");

if (continueButton) {
    continueButton.addEventListener("click", () => {

        if (continueButton.disabled) {
            return;
        }

        // Evita múltiples clics
        continueButton.disabled = true;

        // Animación de salida
        document.body.style.opacity = "0";

        // Avisamos al index.html que la carta terminó
        setTimeout(() => {
            window.parent.postMessage(
                {
                    type: "closeLoveLetter"
                },
                "*"
            );
        }, 600);
    });
}