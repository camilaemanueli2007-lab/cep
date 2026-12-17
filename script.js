const form = document.querySelector("#form-cep");
const inputCep = document.querySelector("#input-cep");
const btnBuscar = document.querySelector("#btn-buscar");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");
const resCep = document.querySelector("#res-cep");
const resLogradouro = document.querySelector("#res-logradouro");
const resBairro = document.querySelector("#res-bairro");
const resCidade = document.querySelector("#res-cidade");


function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.classList.remove("info", "erro");
  if (tipo) {
    mensagem.classList.add(tipo);
  }
}


async function buscarCep(cep) {
  mostrarMensagem("Buscando endereço...", "info");
  resultado.classList.add("oculto");
  btnBuscar.disabled = true;

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      throw new Error("Erro ao consultar o serviço. Tente novamente.");
    }

    const dados = await resposta.json();

    if (dados.erro) {
      throw new Error("CEP não encontrado.");
    }

    resCep.textContent = dados.cep;
    resLogradouro.textContent = dados.logradouro;
    resBairro.textContent = dados.bairro;
    resCidade.textContent = `${dados.localidade} - ${dados.uf}`;

    mostrarMensagem("", null);
    resultado.classList.remove("oculto");
  } catch (erro) {
    mostrarMensagem(erro.message, "erro");
    resultado.classList.add("oculto");
  } finally {
    btnBuscar.disabled = false;
  }
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const cepLimpo = inputCep.value.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    mostrarMensagem("CEP inválido. Digite exatamente 8 números.", "erro");
    resultado.classList.add("oculto");
    return;
  }

  buscarCep(cepLimpo);
});