let caminhadas = [];
let editando = -1;
let excluirIndice = -1;

const splash = document.getElementById("splash");
const home = document.getElementById("home");
const modal = document.getElementById("modal");
const confirmModal = document.getElementById("confirmModal");

const data = document.getElementById("data");
const partida = document.getElementById("partida");
const chegada = document.getElementById("chegada");
const distancia = document.getElementById("distancia");
const peso = document.getElementById("peso");

const modalTitulo = document.getElementById("modalTitulo");
const salvarBtn = document.getElementById("salvar");
const lista = document.getElementById("lista");
const totalCalorias = document.getElementById("totalCalorias");
const emptyState = document.getElementById("emptyState");
const themeSwitch = document.getElementById("themeSwitch");

carregarTema();
carregarDados();
renderizar();

document.getElementById("enterBtn").addEventListener("click", () => {
  splash.classList.add("hidden");
  home.classList.remove("hidden");
});

themeSwitch.addEventListener("change", () => {
  const tema = themeSwitch.checked ? "dark" : "light";

  document.body.className = tema;
  localStorage.setItem("tema", tema);
});

document.getElementById("addBtn").addEventListener("click", () => {
  editando = -1;

  modalTitulo.textContent = "Nova caminhada";
  salvarBtn.textContent = "Cadastrar";

  limparCampos();

  modal.classList.remove("hidden");
});

document.getElementById("cancelar").addEventListener("click", () => {
  modal.classList.add("hidden");
});

salvarBtn.addEventListener("click", salvarCaminhada);

document.getElementById("naoExcluir").addEventListener("click", () => {
  confirmModal.classList.add("hidden");
});

document.getElementById("simExcluir").addEventListener("click", () => {
  if (excluirIndice === -1) {
    return;
  }

  caminhadas.splice(excluirIndice, 1);

  salvarDados();
  renderizar();

  excluirIndice = -1;
  confirmModal.classList.add("hidden");
});

function carregarTema() {
  const tema = localStorage.getItem("tema") || "light";

  document.body.className = tema;
  themeSwitch.checked = tema === "dark";
}

function carregarDados() {
  const dados = localStorage.getItem("caminhadas");

  if (dados == null) {
    caminhadas = [];
  } else {
    caminhadas = JSON.parse(dados);
  }
}

function salvarDados() {
  localStorage.setItem("caminhadas", JSON.stringify(caminhadas));
}

function calcularCalorias(caminhada) {
  return 0.7 * caminhada.peso * caminhada.distancia;
}

function renderizar() {
  lista.innerHTML = "";

  let total = 0;

  caminhadas.forEach((caminhada) => {
    total += calcularCalorias(caminhada);
  });

  totalCalorias.textContent = total.toFixed(1) + " kcal";

  if (caminhadas.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  caminhadas.forEach((caminhada, indice) => {
    const item = document.createElement("div");
    item.className = "item";

    const itemLeft = document.createElement("div");
    itemLeft.className = "item-left";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🚶";

    const info = document.createElement("div");
    info.className = "info";

    const titulo = document.createElement("h3");
    titulo.textContent =
      caminhada.partida + " → " + caminhada.chegada;

    const dataTexto = document.createElement("p");
    dataTexto.textContent = formatarData(caminhada.data);

    const detalhes = document.createElement("p");
    detalhes.textContent =
      Number(caminhada.distancia).toFixed(2) +
      " km • " +
      Number(caminhada.peso).toFixed(1) +
      " kg • " +
      calcularCalorias(caminhada).toFixed(1) +
      " kcal";

    const excluir = document.createElement("button");
    excluir.className = "delete";
    excluir.textContent = "🗑️";

    info.appendChild(titulo);
    info.appendChild(dataTexto);
    info.appendChild(detalhes);

    itemLeft.appendChild(avatar);
    itemLeft.appendChild(info);

    item.appendChild(itemLeft);
    item.appendChild(excluir);

    item.addEventListener("click", () => {
      abrirEdicao(indice);
    });

    excluir.addEventListener("click", (evento) => {
      evento.stopPropagation();

      excluirIndice = indice;
      confirmModal.classList.remove("hidden");
    });

    lista.appendChild(item);
  });
}

function salvarCaminhada() {
  if (
    data.value === "" ||
    partida.value.trim() === "" ||
    chegada.value.trim() === "" ||
    distancia.value === "" ||
    peso.value === ""
  ) {
    return;
  }

  const distanciaValor = Number(distancia.value);
  const pesoValor = Number(peso.value);

  if (distanciaValor <= 0 || pesoValor <= 0) {
    return;
  }

  const caminhada = {
    data: data.value,
    partida: partida.value.trim(),
    chegada: chegada.value.trim(),
    distancia: distanciaValor,
    peso: pesoValor
  };

  if (editando === -1) {
    caminhadas.push(caminhada);
  } else {
    caminhadas[editando] = caminhada;
  }

  salvarDados();
  renderizar();

  editando = -1;
  modal.classList.add("hidden");
}

function abrirEdicao(indice) {
  const caminhada = caminhadas[indice];

  editando = indice;

  modalTitulo.textContent = "Alterar caminhada";
  salvarBtn.textContent = "Alterar";

  data.value = caminhada.data;
  partida.value = caminhada.partida;
  chegada.value = caminhada.chegada;
  distancia.value = caminhada.distancia;
  peso.value = caminhada.peso;

  modal.classList.remove("hidden");
}

function limparCampos() {
  data.value = "";
  partida.value = "";
  chegada.value = "";
  distancia.value = "";
  peso.value = "";
}

function formatarData(valor) {
  if (!valor) {
    return "";
  }

  const partes = valor.split("-");

  if (partes.length !== 3) {
    return valor;
  }

  return partes[2] + "/" + partes[1] + "/" + partes[0];
}