const continueButton = document.getElementById("continueButton");

if (continueButton) {

    continueButton.addEventListener("click", () => {

        if (continueButton.disabled) {
            return;
        }

        // Evita pulsaciones múltiples
        continueButton.disabled = true;

        // Animación de salida
        document.body.style.opacity = "0";

        setTimeout(() => {

            // Avisamos al index.html que la carta terminó
            window.parent.postMessage(
                {
                    type: "closeLoveLetter"
                },
                "*"
            );

        }, 600);

    });

}