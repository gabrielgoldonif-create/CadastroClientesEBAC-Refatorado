export const validarCliente = ({ nome, email }) => {
  const nomeLimpo = nome.trim();
  const emailLimpo = email.trim();

  if (!nomeLimpo || !emailLimpo) {
    return { ok: false, msg: "Preencha nome e e-mail" };
  }

  return { ok: true, data: { nome: nomeLimpo, email: emailLimpo } };
};

export const emailJaExiste = (clientes, email) =>
  clientes.find((c) => c.email === email);

export const gerarListaHTML = (clientes) =>
  clientes
    .map(
      (c) => `
      <li>
        ${c.nome} - ${c.email}
        <button data-acao="excluir" data-id="${c.id}">Excluir</button>
      </li>
    `
    )
    .join("");

export const totalClientes = (clientes) =>
  clientes.reduce((acc) => acc + 1, 0);
