const form = document.getElementById("formulario-personagem");
const campoNome = document.getElementById("campo-nome");
const campoGenero = document.getElementById("campo-genero");
const campoKi = document.getElementById("campo-ki");
const campoMaxKi = document.getElementById("campo-maxki");
const campoRaca = document.getElementById("campo-raca");
const campoAfiliacao = document.getElementById("campo-afiliacao");
const imagemPersonagem = document.getElementById("imagem-personagem");

const mensagemStatus = document.getElementById("mensagem-status");
const botaoBuscar = document.getElementById("botao-buscar");

campoNome.addEventListener("input", () => {
    limparCamposPersonagem();
    exibirMensagem("", "");
});

form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (botaoBuscar.disabled) {
        return;
    }

    const nome = campoNome.value.trim();

    if (nome === "") {
        exibirMensagem("Informe o nome de um personagem.", "erro");
        limparCamposPersonagem();
        return;
    }

    const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

    try {

        botaoBuscar.disabled = true;
        campoNome.disabled = true;
       oBuscar.textC botaontent = "Buscando...";

        limparCamposPersonagem();
        exibirMensagem("Consultando personagem...", "carregando");

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Erro HTTP");
        }

        const dados = await resposta.json();

        if (dados.length === 0) {
            exibirMensagem("Personagem não encontrado.", "erro");
            limparCamposPersonagem();
            return;
        }

        const personagem = dados[0];

        campoGenero.value = personagem.gender;
        campoKi.value = personagem.ki;
        campoMaxKi.value = personagem.maxKi;
        campoRaca.value = personagem.race;
        campoAfiliacao.value = personagem.affiliation;

        imagemPersonagem.src = personagem.image;
        imagemPersonagem.alt = personagem.name;
        imagemPersonagem.hidden = false;

        exibirMensagem("Personagem encontrado!", "sucesso");

    } catch (erro) {

        console.error(erro);

        exibirMensagem(
            "Falha de conexão ao buscar o personagem.",
            "erro"
        );

        limparCamposPersonagem();

    } finally {

        botaoBuscar.disabled = false;
        campoNome.disabled = false;
        botaoBuscar.textContent = "Buscar";

    }
});

function limparCamposPersonagem() {
    campoGenero.value = "";
    campoKi.value = "";
    campoMaxKi.value = "";
    campoRaca.value = "";
    campoAfiliacao.value = "";

    imagemPersonagem.hidden = true;
    imagemPersonagem.removeAttribute("src");
}

function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className = `mensagem ${tipo}`;
}
