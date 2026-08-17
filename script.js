/* ==========================================
   RAKSHA BANDHAN WEBSITE
   JINU ❤️ PAYAL DIDI & PRIYA DIDI
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();

    initStart();

    initLetter();

    initImages();

    initLightbox();

    initMusic();

    initProgress();

    initFloating();

    initFunCards();

    initReplay();

});


/* ==========================================
   LOADER
========================================== */

function initLoader() {

    const loader =
        document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.classList.add("hide");

        }, 800);

    });

}


/* ==========================================
   START EXPERIENCE
========================================== */

function initStart() {

    const startBtn =
        document.getElementById("startBtn");

    const experience =
        document.getElementById("experience");

    if (!startBtn || !experience)
        return;


    startBtn.addEventListener("click", () => {

        experience.classList.remove("hidden");

        fireConfetti();


        setTimeout(() => {

            document
                .querySelector(".intro")
                ?.scrollIntoView({
                    behavior: "smooth"
                });

        }, 200);

    });

}


/* ==========================================
   CONFETTI
========================================== */

function fireConfetti() {

    if (typeof confetti !== "function")
        return;


    confetti({
        particleCount: 100,
        spread: 90,
        startVelocity: 35,
        origin: {
            y: 0.6
        }
    });

}


/* ==========================================
   LETTER
========================================== */

function initLetter() {

    const envelope =
        document.getElementById("envelope");

    const openLetter =
        document.getElementById("openLetter");

    const envelopeArea =
        document.getElementById("envelopeArea");

    const letterPaper =
        document.getElementById("letterPaper");

    const letterText =
        document.getElementById("letterText");

    const letterSource =
        document.getElementById("letterSource");

    const continueBtn =
        document.getElementById("continueBtn");


    if (
        !envelope ||
        !openLetter ||
        !letterPaper ||
        !letterText ||
        !letterSource
    ) {

        console.error(
            "Letter elements not found."
        );

        return;

    }


    let opened = false;


    function showLetter() {

        if (opened)
            return;

        opened = true;


        envelope.classList.add("open");

        fireConfetti();


        setTimeout(() => {

            envelopeArea.style.display =
                "none";


            letterPaper.classList.remove(
                "hidden"
            );


            const text =
                letterSource
                    .content
                    .textContent
                    .trim();


            typeLetter(
                text,
                letterText
            );


            setTimeout(() => {

                letterPaper.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 300);


        }, 900);

    }


    envelope.addEventListener(
        "click",
        showLetter
    );


    openLetter.addEventListener(
        "click",
        showLetter
    );


    if (continueBtn) {

        continueBtn.addEventListener(
            "click",
            () => {

                document
                    .getElementById("memories")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );

    }

}


/* ==========================================
   TYPEWRITER
========================================== */

function typeLetter(text, element) {

    element.innerHTML = "";

    let index = 0;

    const speed = 18;


    const caret =
        document.createElement("span");

    caret.className = "caret";


    function write() {

        if (index < text.length) {

            element.textContent =
                text.substring(
                    0,
                    index + 1
                );


            element.appendChild(caret);

            index++;


            setTimeout(
                write,
                speed
            );

        } else {

            caret.remove();

        }

    }


    write();

}


/* ==========================================
   IMAGE SYSTEM
========================================== */

function initImages() {

    const images =
        document.querySelectorAll(
            "[data-photo]"
        );


    if (!images.length)
        return;


    /*
       Different possible locations.

       The first one is the correct path
       for your shown structure.
    */

    const possibleFolders = [

        "images/memories/",

        "./images/memories/",

        "../images/memories/",

        "rakhi-surprise/images/memories/",

        "./rakhi-surprise/images/memories/",

        "../rakhi-surprise/images/memories/"

    ];


    images.forEach(image => {

        const filename =
            image.dataset.photo;


        let pathIndex = 0;


        function tryNextPath() {

            if (
                pathIndex >=
                possibleFolders.length
            ) {

                /*
                   All paths failed.
                */

                image.alt =
                    "Image could not be loaded";

                image.style.background =
                    "linear-gradient(135deg,#f5dce6,#e9e0f7)";

                console.error(
                    "Image not found:",
                    filename
                );

                return;

            }


            const path =
                possibleFolders[pathIndex]
                + filename;


            const testImage =
                new Image();


            testImage.onload = () => {

                image.src = path;

                console.log(
                    "Loaded:",
                    path
                );

            };


            testImage.onerror = () => {

                pathIndex++;

                tryNextPath();

            };


            testImage.src = path;

        }


        tryNextPath();

    });

}


/* ==========================================
   LIGHTBOX
========================================== */

function initLightbox() {

    const cards =
        document.querySelectorAll(
            ".memory-card"
        );


    const lightbox =
        document.getElementById(
            "lightbox"
        );


    const image =
        document.getElementById(
            "lightboxImage"
        );


    const caption =
        document.getElementById(
            "lightboxCaption"
        );


    const close =
        document.getElementById(
            "closeLightbox"
        );


    cards.forEach(card => {

        card.addEventListener(
            "click",
            () => {

                const img =
                    card.querySelector("img");

                const text =
                    card.querySelector("span");


                if (!img.src)
                    return;


                image.src =
                    img.src;


                image.alt =
                    img.alt;


                caption.textContent =
                    text
                        ? text.textContent
                        : "";


                lightbox.classList.add(
                    "active"
                );


                document.body.style.overflow =
                    "hidden";

            }
        );

    });


    function closeBox() {

        lightbox.classList.remove(
            "active"
        );

        document.body.style.overflow =
            "";

    }


    close.addEventListener(
        "click",
        closeBox
    );


    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target === lightbox
            ) {

                closeBox();

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeBox();

            }

        }
    );

}


/* ==========================================
   MUSIC
========================================== */

function initMusic() {

    const button =
        document.getElementById(
            "musicBtn"
        );

    const music =
        document.getElementById(
            "backgroundMusic"
        );


    if (!button || !music)
        return;


    let playing = false;


    button.addEventListener(
        "click",
        async () => {

            try {

                if (!playing) {

                    await music.play();

                    playing = true;

                    button.textContent =
                        "🔊";

                } else {

                    music.pause();

                    playing = false;

                    button.textContent =
                        "🎵";

                }

            } catch (error) {

                alert(
                    "Music file nahi mila. audio folder mein raksha-bandhan.mp3 rakho 🎵"
                );

            }

        }
    );

}


/* ==========================================
   SCROLL PROGRESS
========================================== */

function initProgress() {

    const progress =
        document.getElementById(
            "progressBar"
        );


    function update() {

        const scrollTop =
            window.scrollY;


        const height =
            document.documentElement.scrollHeight
            - window.innerHeight;


        if (height <= 0)
            return;


        const percent =
            (scrollTop / height) * 100;


        progress.style.width =
            percent + "%";

    }


    window.addEventListener(
        "scroll",
        update,
        { passive: true }
    );


    update();

}


/* ==========================================
   FLOATING HEARTS
========================================== */

function initFloating() {

    const symbols = [
        "❤️",
        "💗",
        "✨",
        "🌸",
        "💫",
        "🪢"
    ];


    function create() {

        const element =
            document.createElement("span");


        element.className =
            "float-item";


        element.textContent =
            symbols[
                Math.floor(
                    Math.random()
                    * symbols.length
                )
            ];


        element.style.left =
            Math.random() * 100
            + "vw";


        element.style.fontSize =
            (14 + Math.random() * 18)
            + "px";


        element.style.setProperty(
            "--drift",
            (
                Math.random() * 100 - 50
            ) + "px"
        );


        const duration =
            7 + Math.random() * 7;


        element.style.animationDuration =
            duration + "s";


        document.body.appendChild(
            element
        );


        setTimeout(() => {

            element.remove();

        }, duration * 1000);

    }


    setInterval(
        create,
        1000
    );

}


/* ==========================================
   FUN CARDS
========================================== */

function initFunCards() {

    const cards =
        document.querySelectorAll(
            ".fun-card"
        );


    cards.forEach(card => {

        card.addEventListener(
            "click",
            () => {

                card.animate(
                    [
                        {
                            transform:
                                "rotate(-3deg)"
                        },

                        {
                            transform:
                                "rotate(3deg)"
                        },

                        {
                            transform:
                                "rotate(0)"
                        }
                    ],
                    {
                        duration: 400
                    }
                );

            }
        );

    });

}


/* ==========================================
   REPLAY
========================================== */

function initReplay() {

    const button =
        document.getElementById(
            "replayBtn"
        );


    if (!button)
        return;


    button.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}