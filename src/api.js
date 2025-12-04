const API_URL = "http://localhost:3000";

export async function listarTarefas() {
  const resposta = await fetch(`${API_URL}/tarefas`);
  if (!resposta.ok) throw new Error("Erro ao listar tarefas");
  return resposta.json();
}

export async function criarTarefa(titulo) {
  const resposta = await fetch(`${API_URL}/tarefas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo }),
  });
  if (!resposta.ok) throw new Error("Erro ao criar tarefa");
  return resposta.json();
}

export async function atualizarTarefa(id, dados) {
  const resposta = await fetch(`${API_URL}/tarefas/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  if (!resposta.ok) throw new Error("Erro ao atualizar tarefa");
  return resposta.json();
}

export async function deletarTarefa(id) {
  const resposta = await fetch(`${API_URL}/tarefas/${id}`, {
    method: "DELETE",
  });
  if (!resposta.ok) throw new Error("Erro ao deletar tarefa");
  return resposta.json();
}
