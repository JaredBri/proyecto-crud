import React, { useState, useEffect } from "react";

function Form({ addOrUpdateItem, itemToEdit }) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (itemToEdit) {
      setInputValue(itemToEdit.value);
    } else {
      setInputValue("");
    }
    setError(""); // Limpiar error al cambiar de item a editar
  }, [itemToEdit]);

  const handleChange = (e) => {
    setInputValue(e.target.value);
    if (error) setError(""); // Quitar error mientras escribe
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) {
      setError("El campo no puede estar vacío o contener solo espacios.");
      return;
    }

    addOrUpdateItem(inputValue.trim());
    setInputValue("");
    setError("");
  };

  return (
    <div className="formulario-contenedor">
      <form onSubmit={handleSubmit} className="formulario">
        <input 
          className={`input-form ${error ? "input-error" : ""}`}
          type="text" 
          value={inputValue} 
          onChange={handleChange}
          placeholder={itemToEdit ? "Editar elemento..." : "Agregar nuevo elemento..."}
        />
        <button type="submit" className={`btn-accion ${itemToEdit ? "btn-editar" : "btn-agregar"}`}>
          {itemToEdit ? "Actualizar" : "Agregar"}
        </button>
      </form>
      {error && <div className="error-mensaje">{error}</div>}
    </div>
  );
}

export default Form;