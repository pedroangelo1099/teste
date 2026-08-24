const botao = document.getElementById("botao");
const particulas = document.getElementById("particulas");
const flor = document.getElementById("flor");
const folhaEspecial = document.getElementById("folhaEspecial");
const fotoCentro = document.getElementById("fotoCentro");
const album = document.getElementById("album");
const mensagem = document.getElementById("mensagem");
const cliqueFoto = document.getElementById("cliqueFoto");
const musica = document.getElementById("musica");

let cliques = 0;
let folhaClicada = false;


/* =========================
   BOTÃO
========================= */

botao.addEventListener("click", function () {

    cliques++;

    /* Música */

    if (musica.paused) {

        musica.volume = 0.45;

        musica.play().catch(function () {});
    }


    /* Posição do botão */

    const rect = botao.getBoundingClientRect();

    const centroX =
        rect.left + rect.width / 2;

    const centroY =
        rect.top + rect.height / 2;


    /* Partículas */

    for (let i = 0; i < 28; i++) {

        const particula =
            document.createElement("div");

        particula.classList.add("particula");

        particula.style.left =
            centroX + "px";

        particula.style.top =
            centroY + "px";


        const angulo =
            Math.random() * Math.PI * 2;

        const distancia =
            50 + Math.random() * 100;


        const x =
            Math.cos(angulo) * distancia;

        const y =
            Math.sin(angulo) * distancia;


        particula.style.setProperty(
            "--x",
            x + "px"
        );

        particula.style.setProperty(
            "--y",
            y + "px"
        );


        const tamanho =
            5 + Math.random() * 7;

        particula.style.width =
            tamanho + "px";

        particula.style.height =
            tamanho + "px";


        particulas.appendChild(
            particula
        );


        setTimeout(function () {

            particula.remove();

        }, 800);
    }


    /* Botão desaparece */

    botao.style.opacity = "0";

    botao.style.transform =
        "translate(-50%, -50%) scale(1.5)";


    setTimeout(function () {

        /* 5 cliques */

        if (cliques >= 5) {

            botao.style.display = "none";

            flor.classList.add("aparecer");

            return;
        }


        /* Nova posição */

        const x =
            Math.random() *
            (window.innerWidth - 200);

        const y =
            Math.random() *
            (window.innerHeight - 180);


        botao.style.left =
            x + "px";

        botao.style.top =
            y + "px";


        botao.style.transform =
            "translate(0,0) scale(1)";

        botao.style.opacity =
            "1";

    }, 350);

});


/* =========================
   CLIQUE NA FOLHA
========================= */

folhaEspecial.addEventListener(
    "click",
    function () {

        if (folhaClicada) {
            return;
        }


        folhaClicada = true;


        /* Para a animação da folha */

        folhaEspecial.style.animation =
            "none";

        folhaEspecial.style.pointerEvents =
            "none";


        /* Folha voa */

        folhaEspecial.classList.add(
            "voando"
        );


        /* =========================
           FOTO CENTRAL APARECE
        ========================== */

        setTimeout(function () {

            fotoCentro.classList.add(
                "aparecer"
            );

        }, 1500);


        /* =========================
           FOTOS 2 E 3 APARECEM
        ========================== */

        setTimeout(function () {

            album.classList.add(
                "mostrar"
            );

        }, 3500);


        /* =========================
           MENSAGEM
        ========================== */

        setTimeout(function () {

            mensagem.classList.add(
                "aparecer"
            );

        }, 5500);


        /* =========================
           FRASE PARA CLICAR
        ========================== */

        setTimeout(function () {

            cliqueFoto.classList.add(
                "aparecer"
            );

        }, 6500);

    }
);


/* =========================
   CLIQUE NA FOTO CENTRAL
========================= */

fotoCentro.addEventListener(
    "click",
    function () {

        /* Evita clicar novamente */

        fotoCentro.style.pointerEvents =
            "none";


        /* Esconde a frase */

        cliqueFoto.classList.add(
            "sumir"
        );


        /* Esconde a flor */

        flor.classList.add(
            "finalizar"
        );


        /* Esconde as fotos */

        album.classList.add(
            "finalizar"
        );


        /* Esconde a mensagem */

        mensagem.classList.remove(
            "aparecer"
        );


        /* =========================
           FRASE FINAL
        ========================== */

        setTimeout(function () {

            const frase =
                document.createElement(
                    "div"
                );


            frase.classList.add(
                "frase-final"
            );


            frase.innerHTML =
                "Eu te amo, meu amor ❤️";


            document.body.appendChild(
                frase
            );


            /* =========================
               CORAÇÕES E ESTRELAS
            ========================== */

            for (
                let i = 0;
                i < 35;
                i++
            ) {

                const coracao =
                    document.createElement(
                        "span"
                    );


                coracao.classList.add(
                    "coracao-final"
                );


                coracao.innerHTML =
                    Math.random() > 0.5
                        ? "💕"
                        : "✨";


                coracao.style.left =
                    Math.random() *
                    100 +
                    "vw";


                coracao.style.top =
                    Math.random() *
                    100 +
                    "vh";


                coracao.style.animationDelay =
                    Math.random() *
                    1.5 +
                    "s";


                document.body.appendChild(
                    coracao
                );


                setTimeout(
                    function () {

                        coracao.remove();

                    },
                    3500
                );
            }

        }, 1200);

    }
);