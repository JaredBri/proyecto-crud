function List({ items, deleteItem, editItem, toggleCompleteItem }) {
  return (
    <ul className="lista-items">
      {items.map((item) => (
        <li key={item.id} className="item-lista">
          <span className={`item-texto ${item.completado ? "tachado" : ""}`}>
            {item.value}
          </span>
          <div className="contenedor-botones">
            <button
              onClick={() => toggleCompleteItem(item.id)}
              className="btn-accion btn-completar"
            >
              {item.completado ? "Deshacer" : "Completar"}
            </button>
            <button
              onClick={() => editItem(item)}
              className="btn-accion btn-editar"
            >
              Editar
            </button>
            <button
              onClick={() => deleteItem(item.id)}
              className="btn-accion btn-eliminar"
            >
              Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default List;