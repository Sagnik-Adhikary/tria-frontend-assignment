import React from 'react';
import ContactItem from './ContactItem';

function ContactList({ contacts }) {
  if (contacts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">No contacts found</div>
        <p className="text-gray-500 text-sm">Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {contacts.map((contact) => (
        <ContactItem key={contact.id} contact={contact} />
      ))}
    </div>
  );
}

export default ContactList;