/* =====================================================
   💖 NEON LOVE GAME
   SISTEMA PRINCIPAL
===================================================== */

const maxLives = 3;

let currentLevel = 1;
let lives = maxLives;
let answering = false;

const correctName = "Sheyla Angela Martinez Joaquin";


/* =====================================================
   PREGUNTAS
===================================================== */

const questions = [

    {
        q: "Nivel 1 💌: ¿Cómo nos conocimos?",
        a: [
            "En persona 👀",
            "TikTok 🎵",
            "Amigos/colegio 🏫",
            "Fiesta 🎉"
        ],
        correct: 1,
        love: "💖 Desde aquel pequeño comienzo, sin saberlo, empezaba una de las historias más bonitas de mi vida."
    },

    {
        q: "Nivel 2 💘: ¿Dónde fue nuestro primer momento especial?",
        a: [
            "Parque 🌳",
            "Restaurante 🍽️",
            "Paseo 🚶",
            "Chat 📱"
        ],
        correct: 0,
        love: "🌹 Hay lugares que simplemente son lugares... y hay otros que se convierten en recuerdos que uno quisiera repetir para siempre."
    },

    {
        q: "Nivel 3 💞: ¿Con quién fue nuestra cita doble?",
        a: [
            "Keyla y Henry",
            "Aldair y Coche",
            "Sergio",
            "Rodrigo"
        ],
        correct: 0,
        love: "💞 Quizás ese día parecía uno más, pero para mí quedó guardado como uno de esos pequeños momentos que hicieron crecer lo nuestro."
    },

    {
        q: "Nivel 4 💻: ¿Cuál es mi pasión?",
        a: [
            "Reparar cosas",
            "Videojuegos",
            "TV",
            "Fiestas"
        ],
        correct: 0,
        love: "💖 Me encanta conocer tus pasiones, tus sueños y hasta esas pequeñas cosas que quizás para otros no significan nada, pero que para mí te hacen especial."
    },

    {
        q: "Nivel 5 💬: ¿Qué nos ayudó a mejorar la relacion?",
        a: [
            "Hablar más",
            "Entendernos",
            "Espacio",
            "Tiempo"
        ],
        correct: 0,
        love: "💗 Aprendimos que amar no significa nunca equivocarse; significa querer entenderse, escucharse y elegir quedarse incluso después de los momentos difíciles."
    },

    {
        q: "Nivel 6 💔➡️💖: ¿Qué aprendimos los 2?",
        a: [
            "Valorarnos",
            "Comunicarnos",
            "No enojarnos",
            "Unión"
        ],
        correct: 1,
        love: "💘 Cada dificultad nos dejó una enseñanza, y cada enseñanza nos dio una razón más para cuidar lo que tenemos."
    },

    {
        q: "Nivel 7 💖: ¿Cómo te digo TE_AMO?",
        a: [
            "KUYAYKI",
            "Amor",
            "Bebé",
            "Mi vida"
        ],
        correct: 0,
        love: "❤️ Una palabra puede parecer pequeña, pero cuando nace del corazón puede contener sentimientos enormes."
    },

    {
        q: "Nivel 8 💞: ¿Qué te gusta que hagamos juntos?",
        a: [
            "Estar juntos",
            "Salir",
            "Chat",
            "Películas"
        ],
        correct: 0,
        love: "🥰 Al final no importa demasiado el lugar, la película o el plan... si estoy contigo, cualquier momento puede convertirse en mi momento favorito."
    },

    {
        q: "Nivel 9 🎶: ¿Esta canción nos representa?",
        a: [
            "Correcta",
            "No",
            "Te equivocaste",
            "Otra"
        ],
        correct: 0,
        love: "🎶 Algunas canciones solamente se escuchan... pero hay canciones que se sienten, porque llevan recuerdos de la persona que amas."
    },

    {
        q: "Nivel 10 💔➡️💖: ¿Cómo empezamos TU_Y_YO?",
        a: [
            "Fríos",
            "Nos conocíamos",
            "Poco a poco",
            "TikTok"
        ],
        correct: 0,
        love: "💖 Quizás comenzó de una manera sencilla, pero terminó convirtiéndose en algo que ocupa un lugar enorme en mi corazón."
    }

];


/* =====================================================
   🎁 RECOMPENSAS
===================================================== */

const rewards = {

    1: {
        type: "image",
        src: "img/1.jpg"
    },

    2: {
        type: "letter",
        src: "cartas/carta1.html"
    },

    3: {
        type: "image",
        src: "img/2.webp"
    },

    4: {
        type: "video",
        src: "video/1.mp4"
    },

    5: {
        type: "letter",
        src: "cartas/carta2.html"
    },

    6: {
        type: "image",
        src: "img/3.webp"
    },

    7: {
        type: "letter",
        src: "cartas/carta3.html"
    },

    8: {
        type: "video",
        src: "video/2.mp4"
    },

    /*
        IMPORTANTE:
        Ya NO existe carta4.html.
        El nivel 9 no intenta cargarla.
    */

    9: {
        type: "image",
        src: "img/5.png"
    },

    10: {
        type: "video",
        src: "video/3.mp4"
    }

};


/* =====================================================
   🎵 MÚSICA
===================================================== */

function getMusic() {
    return document.getElementById("bgMusic");
}

let musicPausedAt = 0;
let musicWasPlaying = false;


function pauseMusicForVideo() {

    const music = getMusic();

    if (!music) return;

    musicWasPlaying = !music.paused;

    if (musicWasPlaying) {

        musicPausedAt = music.currentTime;

        music.pause();

    }

}


function resumeMusicAfterVideo() {

    const music = getMusic();

    if (!music || !musicWasPlaying) return;

    try {

        music.currentTime = musicPausedAt;

    } catch (error) {

        console.log(
            "No se pudo recuperar la posición de la música."
        );

    }

    const playPromise = music.play();

    if (playPromise) {

        playPromise.catch(() => {

            console.log(
                "El navegador bloqueó la reproducción."
            );

        });

    }

    musicWasPlaying = false;

}


/* =====================================================
   💕 CORAZONES
===================================================== */

let particleInterval = null;


function startHearts() {

    if (particleInterval) return;

    particleInterval = setInterval(
        createParticle,
        350
    );

}


function createParticle() {

    const particle =
        document.createElement("div");

    particle.className = "heart";

    const items = [
        "💖",
        "💘",
        "💗",
        "💞",
        "✨",
        "💕"
    ];

    particle.textContent =
        items[
            Math.floor(
                Math.random() * items.length
            )
        ];

    let x =
        Math.random() *
        window.innerWidth;

    let y =
        window.innerHeight + 20;

    const size =
        10 + Math.random() * 18;

    const speed =
        0.8 + Math.random() * 1.5;

    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.fontSize = `${size}px`;

    document.body.appendChild(
        particle
    );

    function move() {

        y -= speed;

        x +=
            Math.sin(y / 25) * 0.5;

        particle.style.top =
            `${y}px`;

        particle.style.left =
            `${x}px`;

        particle.style.opacity =
            Math.max(
                0,
                y / window.innerHeight
            );

        if (y < -50) {

            particle.remove();

            return;

        }

        requestAnimationFrame(move);

    }

    move();

}


/* =====================================================
   ✨ EFECTOS
===================================================== */

function flashScreen() {

    const flash =
        document.createElement("div");

    flash.className = "flash";

    document.body.appendChild(
        flash
    );

    setTimeout(() => {

        flash.remove();

    }, 900);

}


function heartBurst(amount = 12) {

    const centerX =
        window.innerWidth / 2;

    const centerY =
        window.innerHeight / 2;

    const hearts = [
        "💖",
        "💗",
        "💘",
        "💕",
        "✨"
    ];

    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const heart =
            document.createElement("div");

        heart.className = "heart";

        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];

        heart.style.position =
            "fixed";

        heart.style.left =
            `${centerX}px`;

        heart.style.top =
            `${centerY}px`;

        heart.style.fontSize =
            `${18 + Math.random() * 20}px`;

        heart.style.zIndex =
            "9999";

        document.body.appendChild(
            heart
        );

        const angle =
            Math.random() *
            Math.PI *
            2;

        const distance =
            80 +
            Math.random() *
            180;

        const endX =
            Math.cos(angle) *
            distance;

        const endY =
            Math.sin(angle) *
            distance;

        heart.animate(

            [
                {
                    transform:
                        "translate(-50%, -50%) scale(.5)",
                    opacity: 1
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${endX}px),
                            calc(-50% + ${endY}px)
                        ) scale(1.5)`,
                    opacity: 0
                }
            ],

            {
                duration:
                    800 +
                    Math.random() * 500,

                easing:
                    "ease-out"
            }

        );

        setTimeout(() => {

            heart.remove();

        }, 1400);

    }

}


function fireworkBurst(amount = 10) {

    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const firework =
            document.createElement("div");

        firework.className =
            "firework";

        firework.style.left =
            `${Math.random() *
            window.innerWidth}px`;

        firework.style.top =
            `${Math.random() *
            window.innerHeight}px`;

        document.body.appendChild(
            firework
        );

        setTimeout(() => {

            firework.remove();

        }, 800);

    }

}


/* =====================================================
   ❤️ VIDAS
===================================================== */

function updateLives() {

    const life =
        document.getElementById("life");

    if (!life) return;

    let hearts = "";

    for (
        let i = 0;
        i < lives;
        i++
    ) {

        hearts += "❤️";

    }

    for (
        let i = lives;
        i < maxLives;
        i++
    ) {

        hearts += "🖤";

    }

    life.textContent =
        hearts;

}


/* =====================================================
   🎮 CARGAR NIVEL
===================================================== */

function loadLevel() {

    if (
        currentLevel >
        questions.length
    ) {

        ending();

        return;

    }

    const question =
        questions[
            currentLevel - 1
        ];

    const questionElement =
        document.getElementById(
            "question"
        );

    const answersElement =
        document.getElementById(
            "answers"
        );

    const levelElement =
        document.getElementById(
            "level"
        );

    const loveMessage =
        document.getElementById(
            "loveMessage"
        );

    if (
        !questionElement ||
        !answersElement
    ) {

        return;

    }

    questionElement.textContent =
        question.q;

    if (levelElement) {

        levelElement.textContent =
            `Nivel ${currentLevel} / ${questions.length}`;

    }

    if (loveMessage) {

        loveMessage.textContent =
            question.love;

        loveMessage.style.color =
            "#ff4dff";

    }

    answersElement.innerHTML = "";

    question.a.forEach(
        (answer, index) => {

            const button =
                document.createElement(
                    "button"
                );

            button.type = "button";

            button.textContent =
                answer;

            button.addEventListener(
                "click",
                () => checkAnswer(index)
            );

            answersElement.appendChild(
                button
            );

        }
    );

    answering = false;

}


/* =====================================================
   🎁 MOSTRAR RECOMPENSA
===================================================== */

function showReward(level) {

    return new Promise((resolve) => {

        const reward =
            rewards[level];

        const box =
            document.getElementById(
                "rewardBox"
            );

        if (
            !reward ||
            !box
        ) {

            resolve();

            return;

        }

        box.classList.remove(
            "hidden"
        );

        box.innerHTML = "";


        /* =================================================
           💌 CARTA
        ================================================= */

        if (
            reward.type === "letter"
        ) {

            const iframe =
                document.createElement(
                    "iframe"
                );

            iframe.src =
                reward.src;

            iframe.className =
                "letterFrame";

            iframe.title =
                "Carta de amor";

            iframe.setAttribute(
                "allow",
                "autoplay"
            );

            box.appendChild(
                iframe
            );


            const messageHandler =
                (event) => {

                    if (
                        event.source !==
                        iframe.contentWindow
                    ) {

                        return;

                    }

                    if (
                        event.data &&
                        event.data.type ===
                        "closeLoveLetter"
                    ) {

                        window.removeEventListener(
                            "message",
                            messageHandler
                        );

                        closeReward();

                        resolve();

                    }

                };


            window.addEventListener(
                "message",
                messageHandler
            );

            return;

        }


        /* =================================================
           🖼️ IMAGEN
        ================================================= */

        if (
            reward.type === "image"
        ) {

            const img =
                document.createElement(
                    "img"
                );

            img.src =
                reward.src;

            img.alt =
                "Recuerdo especial";

            img.className =
                "rewardImage";


            img.onerror = () => {

                box.innerHTML = `
                    <div class="rewardText">

                        💖 Recuerdo especial 💖

                        <br><br>

                        <small>
                            No se encontró la imagen.
                        </small>

                    </div>
                `;

            };


            box.appendChild(
                img
            );


            setTimeout(() => {

                closeReward();

                resolve();

            }, 3000);

            return;

        }


        /* =================================================
           🎬 VIDEO
        ================================================= */

        if (
            reward.type === "video"
        ) {

            pauseMusicForVideo();


            const video =
                document.createElement(
                    "video"
                );

            video.src =
                reward.src;

            video.controls =
                true;

            video.autoplay =
                true;

            video.playsInline =
                true;

            video.preload =
                "auto";

            video.className =
                "rewardVideo";

            video.setAttribute(
                "webkit-playsinline",
                "true"
            );


            video.addEventListener(
                "ended",
                () => {

                    resumeMusicAfterVideo();

                    closeReward();

                    resolve();

                }
            );


            video.addEventListener(
                "error",
                () => {

                    resumeMusicAfterVideo();


                    box.innerHTML = `

                        <div class="rewardText">

                            💖 Recuerdo especial 💖

                            <br><br>

                            <small>
                                No se pudo cargar este video.
                            </small>

                        </div>

                        <button
                            type="button"
                            class="letterButton"
                            id="videoErrorButton">

                            Continuar 💕

                        </button>

                    `;


                    const errorButton =
                        document.getElementById(
                            "videoErrorButton"
                        );


                    if (errorButton) {

                        errorButton.addEventListener(
                            "click",
                            () => {

                                closeReward();

                                resolve();

                            }
                        );

                    }

                }
            );


            box.appendChild(
                video
            );


            const playPromise =
                video.play();


            if (
                playPromise !== undefined
            ) {

                playPromise.catch(
                    () => {

                        console.log(
                            "Pulsa Play para reproducir el video."
                        );

                    }
                );

            }

            return;

        }

    });

}


/* =====================================================
   🖼️ IMAGEN ESPECIAL ANTES DE LA CARTA FINAL
===================================================== */

function showFinalImage() {

    return new Promise((resolve) => {

        const box =
            document.getElementById(
                "rewardBox"
            );

        if (!box) {

            resolve();

            return;

        }

        box.classList.remove(
            "hidden"
        );

        box.innerHTML = "";


        const container =
            document.createElement(
                "div"
            );

        container.className =
            "finalImageContainer";


        const img =
            document.createElement(
                "img"
            );

        img.src =
            "img/4.jpg";

        img.alt =
            "Nuestro recuerdo final";

        img.className =
            "finalRewardImage";


        const text =
            document.createElement(
                "div"
            );

        text.className =
            "finalImageText";

        text.innerHTML =
            "💖 Y todavía falta algo... 💖";


        container.appendChild(
            img
        );

        container.appendChild(
            text
        );

        box.appendChild(
            container
        );


        /*
            La imagen 4 aparece durante
            4 segundos antes de abrir
            la carta final.
        */

        setTimeout(() => {

            closeReward();

            resolve();

        }, 4000);

    });

}


/* =====================================================
   ❌ CERRAR RECOMPENSA
===================================================== */

function closeReward() {

    const box =
        document.getElementById(
            "rewardBox"
        );

    if (!box) return;

    box.classList.add(
        "hidden"
    );

    box.innerHTML = "";

}


/* =====================================================
   💖 COMPROBAR RESPUESTA
===================================================== */

async function checkAnswer(index) {
    if (answering) return;
    answering = true;

    const question = questions[currentLevel - 1];

    if (!question) {
        answering = false;
        return;
    }

    const buttons = document.querySelectorAll("#answers button");

    // Bloquear botones mientras se procesa la respuesta
    buttons.forEach(button => {
        button.disabled = true;
    });

    // =================================================
    // ❤️ RESPUESTA CORRECTA
    // =================================================
    if (index === question.correct) {

        // Efectos
        heartBurst(15);
        fireworkBurst(12);
        flashScreen();

        // Mostrar mensaje romántico
        const loveMessage = document.getElementById("loveMessage");

        if (loveMessage) {
            loveMessage.textContent =
                "❤️ Sabía que lo recordarías... porque cada recuerdo contigo vive en mi corazón.";

            loveMessage.style.color = "#ff66cc";

            // Animación del mensaje
            loveMessage.animate(
                [
                    {
                        opacity: 0,
                        transform: "scale(0.9)"
                    },
                    {
                        opacity: 1,
                        transform: "scale(1)"
                    }
                ],
                {
                    duration: 600,
                    easing: "ease-out"
                }
            );
        }

        // Guardamos el nivel que acabamos de completar
        const completedLevel = currentLevel;

        // Pasamos internamente al siguiente nivel
        currentLevel++;

        // =================================================
        // ⏳ ESPERAR PARA QUE SE LEA EL MENSAJE
        // =================================================

        await new Promise(resolve => {
            setTimeout(resolve, 2500);
        });

        // =================================================
        // 🎁 MOSTRAR RECOMPENSA
        // =================================================

        await showReward(completedLevel);

        // =================================================
        // 💖 SI TERMINÓ EL NIVEL 10
        // =================================================

        if (currentLevel > questions.length) {

            await showFinalImage();

            ending();

            return;
        }

        // =================================================
        // ➡️ SIGUIENTE NIVEL
        // =================================================

        loadLevel();

        return;
    }

    // =================================================
    // 💔 RESPUESTA INCORRECTA
    // =================================================

    lives--;
    updateLives();

    const loveMessage = document.getElementById("loveMessage");

    if (loveMessage) {
        loveMessage.textContent =
            "💔 No era esa, mi amor... pero todavía tienes otra oportunidad. ❤️";

        loveMessage.style.color = "#ff3355";
    }

    // =================================================
    // 💔 GAME OVER
    // =================================================

    if (lives <= 0) {

        setTimeout(() => {
            gameOver();
        }, 800);

        return;
    }

    // =================================================
    // 🔄 VOLVER A INTENTAR
    // =================================================

    setTimeout(() => {

        answering = false;

        buttons.forEach(button => {
            button.disabled = false;
        });

        if (loveMessage) {
            loveMessage.textContent = question.love;
            loveMessage.style.color = "#ff4dff";
        }

    }, 1200);
}


/* =====================================================
   💌 COMPROBAR NOMBRE
===================================================== */

function checkName() {

    const input =
        document.getElementById(
            "nameInput"
        );

    const message =
        document.getElementById(
            "loginMessage"
        );


    if (!input) return;


    const enteredName =
        input.value
            .trim()
            .replace(/\s+/g, " ");


    if (
        enteredName.toLowerCase() ===
        correctName.toLowerCase()
    ) {

        const login =
            document.getElementById(
                "login"
            );

        const game =
            document.getElementById(
                "game"
            );


        if (login) {

            login.classList.remove(
                "active"
            );

        }


        if (game) {

            game.classList.add(
                "active"
            );

        }


        currentLevel = 1;

        lives = maxLives;

        answering = false;


        updateLives();


        const music =
            getMusic();


        if (music) {

            music.volume = 0.4;

            music.currentTime = 0;


            const playPromise =
                music.play();


            if (playPromise) {

                playPromise.catch(
                    () => {

                        console.log(
                            "Pulsa la pantalla para iniciar la música."
                        );

                    }
                );

            }

        }


        startHearts();

        loadLevel();

        return;

    }


    if (message) {

        message.textContent =
            "💔 Ese no es el nombre correcto, mi amor ❤️";

    }


    input.value = "";

    input.focus();


    input.animate(

        [
            {
                transform:
                    "translateX(0)"
            },

            {
                transform:
                    "translateX(-8px)"
            },

            {
                transform:
                    "translateX(8px)"
            },

            {
                transform:
                    "translateX(0)"
            }
        ],

        {
            duration: 300
        }

    );

}


/* =====================================================
   ENTER EN INPUT
===================================================== */

function setupNameInput() {

    const input =
        document.getElementById(
            "nameInput"
        );


    if (!input) return;


    input.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                checkName();

            }

        }
    );

}


/* =====================================================
   💔 GAME OVER
===================================================== */

function gameOver() {

    answering = true;


    const game =
        document.getElementById(
            "game"
        );


    if (!game) return;


    game.innerHTML = `

        <div class="gameOverBox">

            <h1 class="gameOverTitle">

                💔 GAME OVER 💔

            </h1>

            <p>
                Te quedaste sin vidas...
            </p>

            <p>
                Pero equivocarse no significa
                perder una historia. ❤️
            </p>

            <p>
                Si el amor es verdadero,
                siempre merece otra oportunidad.
            </p>

            <button
                type="button"
                class="restartBtn"
                onclick="restartGame()">

                Intentarlo otra vez 💖

            </button>

        </div>

    `;

}


/* =====================================================
   💖 FINAL
===================================================== */

function ending() {

    answering = true;

    /*
        AQUÍ ESTÁ LA RUTA CORRECTA.

        No existe carta4.html.

        La carta final está directamente
        dentro de la carpeta cartas.
    */

    window.location.href =
        "cartas/final.html";

}


/* =====================================================
   🔄 REINICIAR
===================================================== */

function restartGame() {

    currentLevel = 1;

    lives = maxLives;

    answering = false;


    closeReward();


    const game =
        document.getElementById(
            "game"
        );


    if (!game) return;


    game.innerHTML = `

        <div class="top">

            <div id="life">
                ❤️❤️❤️
            </div>

            <div id="level">
                Nivel 1 / 10
            </div>

        </div>


        <div id="questionBox">

            <h2 id="question"></h2>

            <div id="answers"></div>

        </div>


        <div id="loveMessage"></div>


        <div
            id="rewardBox"
            class="hidden">
        </div>

    `;


    game.classList.add(
        "active"
    );


    updateLives();

    loadLevel();


    const music =
        getMusic();


    if (music) {

        music.volume = 0.4;


        const playPromise =
            music.play();


        if (playPromise) {

            playPromise.catch(
                () => {}
            );

        }

    }

}


/* =====================================================
   🚀 INICIALIZACIÓN
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupNameInput();

        updateLives();

    }
);
