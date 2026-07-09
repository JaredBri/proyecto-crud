import React from "react";

function Item({ item, deleteItem, editItem, toggleComplete }) {
  return (
    <li className={`item-lista ${item.completed ? "completado" : ""}`}>
      <div className="item-contenido" onClick={() => toggleComplete(item.id)}>
        <input 
          type="checkbox" 
          checked={item.completed} 
          onChange={() => toggleComplete(item.id)}
          className="item-checkbox"
        />
        <span className="item-texto">{item.value}</span>
      </div>
      <div className="item-acciones">
        {!item.completed && (
          <button className="btn-accion btn-editar" onClick={() => editItem(item)}>Editar</button>
        )}
        <button className="btn-accion btn-eliminar" onClick={() => deleteItem(item)}>Eliminar</button>
      </div>
    </li>
  );   
}

export default Item;