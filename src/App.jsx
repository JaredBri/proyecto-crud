import { useState, useEffect } from "react";
import Form from "./components/Form";
import List from "./components/List";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);
  
  // Estado para controlar qué elemento se quiere eliminar (para la confirmación en línea)
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("items")) || [];
    setItems(storedItems);
  }, []);

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      setItems(items.map(item => 
        item.id === itemToEdit.id ? { ...item, value } : item
      ));
      setItemToEdit(null);
    } else {
      setItems([...items, { id: Date.now(), value }]);
    }
  };

  const initiateDelete = (item) => {
    setItemToDelete(item);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      setItems(items.filter(item => item.id !== itemToDelete.id));
      if (itemToEdit && itemToEdit.id === itemToDelete.id) {
        setItemToEdit(null);
      }
      setItemToDelete(null);
    }
  };

  const cancelDelete = () => {
    setItemToDelete(null);
  };

  const editItem = (item) => {
    setItemToEdit(item);
  };

  return (
    <div className="tarjeta">
      <h1>CRUD LocalStorage</h1>
      
      <Form addOrUpdateItem={addOrUpdateItem} itemToEdit={itemToEdit} />
      
      <div className="info-bar">
        <span className="contador-items">
          Total: <strong>{items.length}</strong>
        </span>
      </div>

      {/* Alerta de confirmación integrada dentro de la tarjeta */}
      {itemToDelete && (
        <div className="alerta-confirmacion">
          <p>¿Seguro que deseas eliminar <strong>"{itemToDelete.value}"</strong>?</p>
          <div className="alerta-botones">
            <button className="btn-accion btn-confirmar" onClick={confirmDelete}>Sí, eliminar</button>
            <button className="btn-accion btn-cancelar" onClick={cancelDelete}>Cancelar</button>
          </div>
        </div>
      )}

      <List items={items} deleteItem={initiateDelete} editItem={editItem} />
    </div>
  );
}

export default App;