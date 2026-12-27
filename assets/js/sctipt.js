document.addEventListener("DOMContentLoaded", () => {
    const fullName = "Gabriela da Rosa Zanetti";
    const shortName = "Gabii";

    const typingSpeed = 80;
    const deletingSpeed = 50;
    const delayAfterFull = 1200;

    const nameEl = document.getElementById("meu-nome");

    let charIndex = 0;
    let mode = "typingToFull";
    let isHover = false;

    function loop() {
        if (mode === "typingToFull") {
            nameEl.textContent = fullName.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === fullName.length) {
                setTimeout(() => mode = "deletingToShort", delayAfterFull);
            }
        } 
        else if (mode === "deletingToShort") {
            nameEl.textContent = fullName.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === shortName.length) {
                nameEl.textContent = shortName;
                mode = "idle";
            }
        } 
        else if (mode === "expandingOnHover") {
            nameEl.textContent = fullName.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === fullName.length) {
                mode = "hovered";
            }
        } 
        else if (mode === "shrinkingAfterHover") {
            nameEl.textContent = fullName.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === shortName.length) {
                nameEl.textContent = shortName;
                mode = "idle";
            }
        }

        setTimeout(loop, mode.includes("deleting") || mode === "shrinkingAfterHover" ? deletingSpeed : typingSpeed);
    }

    nameEl.addEventListener("mouseenter", () => {
        if (mode === "idle") {
            mode = "expandingOnHover";
            charIndex = shortName.length;
        }
        isHover = true;
    });

    nameEl.addEventListener("mouseleave", () => {
        if (mode === "hovered") {
            mode = "shrinkingAfterHover";
            charIndex = fullName.length;
        }
        isHover = false;
    });

    nameEl.textContent = "";
    loop();
    
    const scrollTrigger = 300;
    const backToTop = document.getElementById('back-to-top');

    function handleBackToTop() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        if (scrollTop > scrollTrigger) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }

    handleBackToTop();

    window.addEventListener('scroll', handleBackToTop);

    backToTop.addEventListener('click', function (e) {
        e.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    const grid = document.getElementById("lista-projetos");
    const details = document.getElementById("detalhes-projeto");
    const techIcons = ["python", "html", "css", "php"];

    function renderTechs(techs) {
        return techs
            .map(tech => techIcons.includes(tech)
                ? `<img alt="${tech}" src="assets/image/${tech}.svg">`
                : `<span>${tech}</span>`)
            .join(" ");
    }

    function openDetails(project) {
        details.querySelector(".details-content").innerHTML = `
            <h3 id="detalhes-titulo">${project.title}</h3>
            <img src="assets/image/${project.linkImg}" alt="Tela do projeto ${project.title}">
            <ul>${project.sobre.map(item => `<li>${item}</li>`).join("")}</ul>
            <div class="project-tech">${renderTechs(project.tecnologias)}</div>
            ${project.privado ? "<p>O código deste projeto é privado.</p>" : ""}
        `;
        details.showModal();
    }

    details.addEventListener("click", event => {
        if (event.target === details) details.close();
    });

    fetch("assets/json/listaProjetos.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao carregar o JSON");
            }
            return response.json();
        })
        .then(projects => {
            projects.forEach(project => {
                const card = document.createElement("div");
                card.classList.add("project-card");

                // Repositório privado nunca vira link: o visitante receberia um 404.
                const url = project.demo
                    || (project.privado ? null : `https://github.com/GabrielaZanetti/${project.link}`);
                const image = `<img src="assets/image/${project.linkImg}" alt="Tela do projeto ${project.title}">`;

                card.innerHTML = `
                    ${url
                        ? `<a href="${url}" class="card-img" target="_blank" rel="noopener noreferrer">${image}</a>`
                        : `<button type="button" class="card-img open-details">${image}</button>`}

                    <div class="project-content">
                        <h3>${project.title}</h3>
                        <p>${project.resumo}</p>
                        <div class="project-tech">${renderTechs(project.tecnologias)}</div>
                        <div class="project-actions">
                            <button type="button" class="link open-details">Detalhes</button>
                            ${url
                                ? `<a href="${url}" class="link" target="_blank" rel="noopener noreferrer">${project.demo ? "Ver demo" : "Ver projeto"}</a>`
                                : ""}
                        </div>
                    </div>
                `;

                card.querySelectorAll(".open-details").forEach(button => {
                    button.addEventListener("click", () => openDetails(project));
                });

                grid.appendChild(card);
            });
        })
        .catch(error => {
            console.error(error);
        });

    const anoAtual = new Date().getFullYear();
    document.getElementById('ano').textContent = anoAtual;
});
