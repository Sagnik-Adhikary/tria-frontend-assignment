import React from 'react';
import ContactItem from './ContactItem';


function ContactList({ contacts }) {
  

  if (contacts.length === 0) {
    return <p className="text-center text-slate-500 p-8">No contacts found.</p>;
  }

  return (
    <ul className="divide-y divide-slate-200">
      {contacts.map((contact) => (
        <ContactItem key={contact.id} contact={contact} />
      ))}
    </ul>
  );
}

export default ContactList;