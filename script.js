const API_URL = "https://hp-api.onrender.com/api/characters";
const TOTAL_PERGUNTAS = 10;

const loading = document.getElementById("loading");
const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");
const errorScreen = document.getElementById("error-screen");

let personagens = [];
let perguntas = [];
let perguntaAtual = 0;
let pontuacao = 0;
let respondida = false;

function mostrarTela(tela) {
  [startScreen, questionScreen, resultScreen, errorScreen].forEach(item => item.hidden = true);
  tela.hidden = false;
}

async function carregarPersonagens() {
  loading.hidden = false;
  [startScreen, questionScreen, resultScreen, errorScreen].forEach(item => item.hidden = true);
  document.getElementById("question-counter").textContent = "CARREGANDO ARQUIVOS";

  try {
    const resposta = await fetch(API_URL);
    if (!resposta.ok) throw new Error("Falha na API");

    const dados = await resposta.json();
    // Mantém apenas personagens que possuem nome e imagem.
    personagens = dados.filter(p => p.name && p.image);

    if (personagens.length < 4) throw new Error("Poucos personagens disponíveis");

    loading.hidden = true;
    document.getElementById("question-counter").textContent = "10 PERGUNTAS";
    mostrarTela(startScreen);
  } catch (erro) {
    console.error(erro);
    loading.hidden = true;
    mostrarTela(errorScreen);
    document.getElementById("question-counter").textContent = "SEM CONEXÃO";
  }
}

function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function iniciarQuiz() {
  perguntas = embaralhar(personagens).slice(0, TOTAL_PERGUNTAS);
  perguntaAtual = 0;
  pontuacao = 0;
  mostrarTela(questionScreen);
  mostrarPergunta();
}

function mostrarPergunta() {
  respondida = false;
  const personagem = perguntas[perguntaAtual];
  const alternativas = embaralhar([
    personagem,
    ...embaralhar(personagens.filter(p => p.name !== personagem.name)).slice(0, 3)
  ]);

  document.getElementById("question-counter").textContent =
    `${String(perguntaAtual + 1).padStart(2, "0")} / ${TOTAL_PERGUNTAS}`;
  document.getElementById("question-kicker").textContent =
    `PERGUNTA ${String(perguntaAtual + 1).padStart(2, "0")}`;
  document.getElementById("progress-bar").style.width =
    `${(perguntaAtual / TOTAL_PERGUNTAS) * 100}%`;

  const imagem = document.getElementById("character-image");
  imagem.src = personagem.image;
  imagem.alt = "Imagem de personagem para identificar";

  document.getElementById("answer-feedback").textContent = "";
  document.getElementById("next-button").disabled = true;
  document.getElementById("next-button").innerHTML =
    perguntaAtual === TOTAL_PERGUNTAS - 1 ? 'Ver resultado <span>✦</span>' : 'Próxima pergunta <span>→</span>';

  const area = document.getElementById("answers");
  area.innerHTML = "";

  alternativas.forEach(alternativa => {
    const botao = document.createElement("button");
    botao.className = "answer-button";
    botao.textContent = alternativa.name;
    botao.addEventListener("click", () => verificarResposta(botao, alternativa, personagem));
    area.appendChild(botao);
  });
}

function verificarResposta(botaoEscolhido, escolha, correta) {
  if (respondida) return;
  respondida = true;

  const botoes = document.querySelectorAll(".answer-button");
  botoes.forEach(botao => {
    botao.disabled = true;
    if (botao.textContent === correta.name) botao.classList.add("correct");
  });

  const feedback = document.getElementById("answer-feedback");
  if (escolha.name === correta.name) {
    pontuacao++;
    feedback.textContent = "Resposta correta! Muito bem, bruxo(a).";
  } else {
    botaoEscolhido.classList.add("wrong");
    feedback.textContent = `Resposta incorreta. O personagem é ${correta.name}.`;
  }

  document.getElementById("progress-bar").style.width =
    `${((perguntaAtual + 1) / TOTAL_PERGUNTAS) * 100}%`;
  document.getElementById("next-button").disabled = false;
}

function proximaPergunta() {
  perguntaAtual++;
  if (perguntaAtual < TOTAL_PERGUNTAS) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  mostrarTela(resultScreen);
  document.getElementById("question-counter").textContent = "DESAFIO CONCLUÍDO";
  document.getElementById("final-score").textContent = pontuacao;

  let titulo = "Continue praticando!";
  let mensagem = "Todo grande bruxo começou aprendendo. Tente novamente para melhorar sua pontuação.";

  if (pontuacao >= 9) {
    titulo = "Mestre da magia!";
    mensagem = "Impressionante! Você conhece muito bem os personagens do mundo bruxo.";
  } else if (pontuacao >= 7) {
    titulo = "Conhecedor de Hogwarts!";
    mensagem = "Muito bem! Seu conhecimento sobre o mundo mágico está afiado.";
  } else if (pontuacao >= 5) {
    titulo = "Aprendiz promissor!";
    mensagem = "Você está no caminho certo. Mais uma rodada e sua magia ficará ainda melhor.";
  }

  document.getElementById("result-title").textContent = titulo;
  document.getElementById("result-message").textContent = mensagem;
}

document.getElementById("start-button").addEventListener("click", iniciarQuiz);
document.getElementById("next-button").addEventListener("click", proximaPergunta);
document.getElementById("restart-button").addEventListener("click", iniciarQuiz);
document.getElementById("retry-button").addEventListener("click", carregarPersonagens);

carregarPersonagens();
