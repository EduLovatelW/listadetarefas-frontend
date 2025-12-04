export default function TaskList({ tarefas, onToggle, onDelete }) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px",
            marginBottom: "10px",
            background: "#f0f0f0",
            borderRadius: "5px",
            alignItems: "center",
          }}
        >
          <span
            style={{
              textDecoration: tarefa.concluida ? "line-through" : "none",
              cursor: "pointer",
            }}
            onClick={() =>
              onToggle(tarefa.id, { concluida: tarefa.concluida ? 0 : 1 })
            }
          >
            {tarefa.titulo}
          </span>

          <button
            onClick={() => onDelete(tarefa.id)}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "6px 10px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Excluir
          </button>
        </li>
      ))}
    </ul>
  );
}
