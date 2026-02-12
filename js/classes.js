// js/classes.js

export class Cliente {
  constructor({ id, nome, email }) {
    this.id = id;
    this.nome = nome;
    this.email = email;
  }
}

export class ClienteService {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  async listar() {
  const r = await fetch(this.apiUrl);
  const data = await r.json();

  return data.map(
    (c) => new Cliente({ id: c.id, nome: c.nome, email: c.email })
  );
}

async criar({ nome, email }) {
  const r = await fetch(this.apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email }),
  });

  const data = await r.json();
  return new Cliente({ id: data.id, nome: data.nome, email: data.email });
}


  async excluir(id) {
    const r = await fetch(`${this.apiUrl}/${id}`, { method: "DELETE" });
    if (!r.ok) throw new Error("Falha ao excluir");
    return true;
  }
}
