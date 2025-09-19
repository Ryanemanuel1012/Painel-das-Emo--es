const form = document.getElementById("humor-form");
const inputHumor = document.getElementById("humor");
const humorRegistrado = document.getElementById("humor-registrado");
const btnMensagem = document.getElementById("mensagem-btn");
const mensagemDiv = document.getElementById("mensagem-motivacional");
const imagemDiv = document.getElementById("imagem-humor");

const dadosHumor = {
  feliz: {
    mensagens: [
      "A felicidade é uma luz que se espalha com um sorriso.",
      "Cada momento alegre é uma semente de esperança.",
      "Sorrir hoje é abrir caminho para dias melhores."
    ],
    imagem: "https://media.tenor.com/NFAZkuLYdqwAAAAm/%EB%AA%A8%EB%AA%A8%EC%B0%8C-%ED%8C%94%EC%A7%9D%ED%8C%94%EC%A7%9D.webp"
  },
  triste: {
    mensagens: [
      "Mesmo na tristeza, há força para recomeçar.",
      "Chorar é libertar a alma e se permitir sentir.",
      "A tempestade passa e o sol volta a brilhar."
    ],
    imagem: "https://media.tenor.com/x1dYnqeehLAAAAAM/stitch-sad-sad-stitch.gif"
  },
  ansioso: {
    mensagens: [
      "Respire fundo, o tempo é seu aliado.",
      "Um passo de cada vez, você consegue.",
      "A calma vem quando a mente encontra seu ritmo."
    ],
    imagem: "https://media.tenor.com/KbV40JBqKp4AAAAm/tea-sleepy.webp"
  }
};

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const humor = inputHumor.value.toLowerCase().trim();

  localStorage.setItem("humor", humor);
  humorRegistrado.textContent = `Humor registrado: ${humor}`;
  mensagemDiv.textContent = "";
  imagemDiv.innerHTML = "";
  inputHumor.value = "";
});

btnMensagem.addEventListener("click", function () {
  const humor = localStorage.getItem("humor");

  if (!humor) {
    mensagemDiv.textContent = "Por favor, registre seu humor antes.";
    return;
  }

  const info = dadosHumor[humor];

  if (info) {
    const mensagens = info.mensagens;
    const mensagemAleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];
    mensagemDiv.textContent = mensagemAleatoria;

    imagemDiv.innerHTML = `<img src="${info.imagem}" alt="Imagem para humor ${humor}">`;
  } else {
    mensagemDiv.textContent = "Humor não reconhecido. Lembre-se: você é importante!";
    imagemDiv.innerHTML = `<img src="https://i.imgur.com/1v3NRCY.png" alt="Humor neutro">`;
  }
});
