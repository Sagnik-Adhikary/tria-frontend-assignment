import React from 'react';
import userIcon from '../assets/user-icon.svg';

function ContactItem({ contact }) {
  return (
    <li className="flex items-center gap-4 p-4 border-b border-slate-200 hover:bg-slate-50 transition">
      <div className="shrink-0">
        <img src={userIcon} alt="User Icon" className="w-12 h-12 rounded-full bg-slate-200 p-1" />
      </div>
      <div className="grow">
        <h3 className="text-lg font-semibold text-slate-800">{contact.name}</h3>
        <p className="text-sm text-slate-500">{contact.phone}</p>
        <p className="text-sm text-slate-500">{contact.email}</p>
      </div>
    </li>
  );
}

export default ContactItem;