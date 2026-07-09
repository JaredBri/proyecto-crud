import { useState, useEffect } from "react";

function Form({ addOrUpdateItem, itemToEdit }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (itemToEdit) {
      setValue(itemToEdit.value);
    } else {
      setValue("");
    }
  }, [itemToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ejecuta la función; si es válida, limpia el input. Si no, mantiene lo que escribió el usuario.
    const fueExitoso = addOrUpdateItem(value);
    if (fueExitoso) {
      setValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <input
        type="text"
        className="input-form"
        placeholder="Escribe algo..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="btn-guardar">
        {itemToEdit ? "Actualizar" : "Guardar"}
      </button>
    </form>
  );
}

export default Form;