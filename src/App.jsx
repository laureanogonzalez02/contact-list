import { useState } from "react";
import "./App.css";
import ContactCard from "./assets/components/ContactCard";
import AddContact from "./assets/components/AddContact";

function App() {
  const [contacts, setContacts] = useState([]);

  const [showAddContact, setShowAddContact] = useState(false);

  const handleAddContact = (newContact) => {
    setContacts((prev) => [
      { id: crypto.randomUUID(), ...newContact },
      ...prev,
    ]);
    setShowAddContact(false);
  };

  const handleDelete = (id) => {
    if (!confirm("Estas seguro que quieres eliminar este contacto?")) {
      return;
    }
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };

  return (
    <>
      <div className="container my-4 py-4">
        <h2 className="mb-4 text-center text-success fw-bold">Contact List</h2>
        <button
          className="btn btn-success mb-4 d-block mx-auto"
          onClick={() => setShowAddContact(true)}
        >
          Añadir Contacto
        </button>
        {contacts.length === 0 && (
          <div className="text-center text-muted">
            No hay contactos para mostrar.
          </div>
        )}
        <div className="col-12 col-md-8 mx-auto">
          {contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onDelete={() => handleDelete(contact.id)}
            />
          ))}
        </div>
        {showAddContact && (
          <AddContact
            onClose={() => setShowAddContact(false)}
            onSave={handleAddContact}
          />
        )}
      </div>
    </>
  );
}

export default App;
