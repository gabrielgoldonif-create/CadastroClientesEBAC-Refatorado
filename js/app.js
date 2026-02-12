import { ClienteService } from "./classes.js";
import {
  validarCliente,
  emailJaExiste,
  gerarListaHTML,
  totalClientes,
} from "./utils.js";

const API = "https://697cabc9889a1aecfeb33332.mockapi.io/clientes";

const service = new ClienteService(API);

const lista = document.getElementById("listaClientes");
const btn = document.getElementById("btnSalvarCliente");
const inpNome = document.getElementById("cli-nome");
const inpEmail = document.getElementById("cli-email");

let clientes = [];

function render() {
  lista.innerHTML = gerarListaHTML(clientes);
}

async function carregarClientes() {
  clientes = await service.listar();
  render();
}

btn.addEventListener("click", async () => {
  const valid = validarCliente({
    nome: inpNome.value,
    email: inpEmail.value,
  });

  if (!valid.ok) {
    alert(valid.msg);
    return;
  }

  await service.criar(valid.data);

  inpNome.value = "";
  inpEmail.value = "";

  carregarClientes();
});

lista.addEventListener("click", async (e) => {
  const botao = e.target.closest('button[data-acao="excluir"]');
  if (!botao) return;

  await service.excluir(botao.dataset.id);
  carregarClientes();
});

carregarClientes();

