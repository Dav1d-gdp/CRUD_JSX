const { useState } = React;

function App() {
  const [itens, setItens] = useState([]);
  const [novoItem, setNovoItem] = useState("");
  const [indiceEdicao, setIndiceEdicao] = useState(null);

  // CREATE
  function adicionarItem() {
    if (novoItem === "") return;

    setItens([...itens, novoItem]);
    setNovoItem("");
  }

  // UPDATE: coloca o item no input
  function atualizarItem(index) {
    setNovoItem(itens[index]);
    setIndiceEdicao(index);
  }

  // UPDATE: salva a alteração
  function salvarItem() {
    const novaLista = itens.map((item, index) =>
      index === indiceEdicao ? novoItem : item
    );

    setItens(novaLista);
    setNovoItem("");
    setIndiceEdicao(null);
  }

  // DELETE
  function removerItem(index) {
    const novaLista = itens.filter((_, i) => i !== index);
    setItens(novaLista);
  }

  // READ: a lista é exibida no JSX
  return (
    <>
      <h2>Controle de Itens</h2>

      <input
        value={novoItem}
        onChange={(e) => setNovoItem(e.target.value)}
      />

      {indiceEdicao === null ? (
        <button onClick={adicionarItem}>
          Adicionar
        </button>
      ) : (
        <button onClick={salvarItem}>
          Salvar
        </button>
      )}

      <ul>
        {itens.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => atualizarItem(index)}>
              Atualizar
            </button>
            <button onClick={() => removerItem(index)}>
              Remover
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);