import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import {
  listarTarefas,
  criarTarefa,
  atualizarTarefa,
  deletarTarefa
} from "./api";

export default function App() {
  const [tarefas, setTarefas] = useState([]);

  // Carrega as tarefas ao iniciar
  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    const dados = await listarTarefas();
    setTarefas(dados);
  }

  // Criar tarefa
  async function handleAdd(titulo) {
    const nova = await criarTarefa(titulo);
    setTarefas([...tarefas, nova]); // atualiza o estado
  }

  // Alternar concluída
  async function handleToggle(id, dados) {
    await atualizarTarefa(id, dados);
    carregar(); // recarrega após atualizar
  }

  // Apagar tarefa
  async function handleDelete(id) {
    await deletarTarefa(id);
    setTarefas(tarefas.filter(t => t.id !== id));
  }

  return (
    <div style={{ width: "400px", margin: "30px auto" }}>
      <h1>Lista de Tarefas</h1>

      <TaskForm onAdd={handleAdd} />

      <TaskList
        tarefas={tarefas}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}
