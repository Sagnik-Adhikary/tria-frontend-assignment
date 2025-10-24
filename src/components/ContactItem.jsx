import React from 'react';
import { User, Phone, Mail } from 'lucide-react';

function ContactItem({ contact }) {
  return (
    <li className="flex items-center gap-4 p-4 bg-gray-700 border border-gray-600 rounded-lg hover:bg-gray-600 hover:border-gray-500 transition-all duration-300 hover:shadow-lg hover:transform hover:translate-x-2">
      <div className="shrink-0">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <User className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="grow min-w-0">
        <h3 className="text-lg font-semibold text-white truncate">{contact.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <Phone className="w-4 h-4 text-gray-400" />
          <p className="text-sm text-gray-300">{contact.phone}</p>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <Mail className="w-4 h-4 text-gray-400" />
          <p className="text-sm text-gray-300 truncate">{contact.email}</p>
        </div>
      </div>
    </li>
  );
}

export default ContactItem;