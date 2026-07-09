import { useState, useEffect } from "react";
import Form from "./components/Form";
import List from "./components/List";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [error, setError] = useState("");
  
  // NUEVO ESTADO: Para controlar si mostramos la confirmación interna
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("items")) || [];
    setItems(storedItems);
  }, []);

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (!value.trim()) {
      setError("El campo no puede estar vacío ni contener solo espacios.");
      return false;
    }

    setError("");

    if (itemToEdit) {
      setItems(items.map(item => 
        item.id === itemToEdit.id ? { ...item, value: value.trim() } : item
      ));
      setItemToEdit(null);
    } else {
      setItems([...items, { id: Date.now(), value: value.trim(), completado: false }]);
    }
    return true;
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const editItem = (item) => {
    setError("");
    setItemToEdit(item);
  };

  const toggleCompleteItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completado: !item.completado } : item
    ));
  };

  // FUNCIÓN MODIFICADA: Ahora ejecuta el borrado definitivo
  const confirmarBorrarTodo = () => {
    setItems([]);
    setItemToEdit(null);
    setError("");
    setMostrarConfirmacion(false); // Cerramos el panel de confirmación
  };

  return (
    <div className="tarjeta">
      <h1>CRUD con LocalStorage</h1>
      
      {error && <div className="mensaje-error">{error}</div>}

      <Form addOrUpdateItem={addOrUpdateItem} itemToEdit={itemToEdit} />
      
      <List 
        items={items} 
        deleteItem={deleteItem} 
        editItem={editItem} 
        toggleCompleteItem={toggleCompleteItem} 
      />

      {/* SECCIÓN MODIFICADA: Botón o Panel de Confirmación */}
      {items.length > 0 && (
        <div className="contenedor-borrar-todo">
          {!mostrarConfirmacion ? (
            // Estado inicial: muestra el botón normal
            <button 
              onClick={() => setMostrarConfirmacion(true)} 
              className="btn-borrar-todo"
            >
              Borrar todo
            </button>
          ) : (
            // Estado de confirmación: se muestra dentro de la tarjeta
            <div className="alerta-confirmacion">
              <p>¿Estás seguro de que quieres borrar todos los elementos?</p>
              <div className="botones-confirmacion">
                <button onClick={confirmarBorrarTodo} className="btn-confirmar-si">
                  Sí, borrar
                </button>
                <button onClick={() => setMostrarConfirmacion(false)} className="btn-confirmar-no">
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;