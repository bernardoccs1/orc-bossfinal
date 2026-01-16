const heroi = {
    nome: "Bernardo Campos",
    classe: "Desenvolvedor",
    nivel: 1,
    xp: 0
};

function inicializar() {
    document.querySelector("#hero-nome").textContent = heroi.nome;
    document.querySelector("#hero-classe").textContent = heroi.classe;
    document.querySelector("#hero-nivel").textContent = heroi.nivel;
    document.querySelector("#hero-xp").textContent = heroi.xp;
    
    document.querySelector("#btn-xp").addEventListener("click", aumentarXP);
    document.querySelector("#form-contato").addEventListener("submit", validarFormulario);
    
    document.querySelectorAll(".btn-ver-mais").forEach(btn => {
        btn.addEventListener("click", function() {
            const content = this.previousElementSibling;
            content.style.display = content.style.display === "none" ? "block" : "none";
            this.textContent = content.style.display === "none" ? "Ver mais" : "Fechar";
        });
    });
    
    buscarFato();
}

function aumentarXP() {
    heroi.xp += 20;
    if (heroi.xp >= 100) {
        heroi.nivel++;
        heroi.xp = 0;
        alert("Parabéns! Você subiu para o nível " + heroi.nivel);
    }
    atualizarTela();
}

function atualizarTela() {
    document.querySelector("#hero-nivel").textContent = heroi.nivel;
    document.querySelector("#hero-xp").textContent = heroi.xp;
}

function converter() {
    const metros = document.querySelector("#input-metros").value;
    const resultado = document.querySelector("#resultado-conversor");
    if (metros !== "") {
        resultado.textContent = metros + "m = " + (metros * 100) + "cm";
    }
}

function gerarSenha() {
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let senha = "";
    for (let i = 0; i < 10; i++) {
        senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    document.querySelector("#resultado-senha").textContent = "Senha: " + senha;
}

function validarFormulario(e) {
    e.preventDefault();
    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;
    const status = document.querySelector("#msg-status");

    if (nome === "" || email === "") {
        status.textContent = "Erro: Preencha todos os campos!";
        status.style.color = "red";
    } else {
        status.textContent = "Sucesso: Mensagem enviada!";
        status.style.color = "green";
        document.querySelector("#form-contato").reset();
    }
}

async function buscarFato() {
    try {
        const response = await fetch("https://catfact.ninja/fact");
        const data = await response.json();
        document.querySelector("#fato-texto").textContent = data.fact;
    } catch (error) {
        document.querySelector("#fato-texto").textContent = "Não foi possível carregar o fato.";
    }
}

window.onload = inicializar;
