import React from "react";

function Item({ item, deleteItem, editItem }) {
  return (
    <li className="item-lista">
      <span className="item-texto">{item.value}</span>
      <div className="item-acciones">
        <button className="btn-accion btn-editar" onClick={() => editItem(item)}>Editar</button>
        <button className="btn-accion btn-eliminar" onClick={() => deleteItem(item)}>Eliminar</button>
      </div>
    </li>
  );   
}

export default Item;