import { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import ContactList from './components/ContactList';
import SearchBar from './components/SearchBar';
import AddContactForm from './components/AddContactForm';

import { Loader2 } from 'lucide-react';


const initialContacts = [
  { id: 1, name: 'Aarav Sharma', phone: '9876543210', email: 'aarav@example.com' },
  { id: 2, name: 'Diya Patel', phone: '8765432109', email: 'diya@example.com' },
  { id: 3, name: 'Rohan Mehta', phone: '7654321098', email: 'rohan@example.com' },
  { id: 4, name: 'Priya Singh', phone: '6543210987', email: 'priya@example.com' },
];

function App() {
  const [allContacts, setAllContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setAllContacts(initialContacts);
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleAddContact = (newContact) => {
    const contactWithId = { ...newContact, id: Date.now() };
    setAllContacts([...allContacts, contactWithId]);
    toast.success('Contact added successfully!');
  };

  const filteredContacts = allContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  console.log('About to render, isLoading is:', isLoading);

  return (
    <>
      <Toaster position="top-right" />
      {/* Main container with a light gray background */}
      <div className="bg-amber-300 min-h-screen max-w-screen min-w-screen">
        <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-slate-800">Contact List</h1>
          </header>

          {/* Grid layout for the main content */}
          <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Contacts section, taking 2/3 of the space on medium screens */}
            <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-slate-700 mb-4">My Contacts</h2>
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
              {isLoading ? (
                // If isLoading is true, show the Spinner
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center space-x-2 text-slate-500">
                    <Loader2 className="h-6 w-6 animate-spin" />
                    <span>Loading...</span>
                  </div>
                </div>
              ) : (
                // If isLoading is false, show the ContactList
                <div className="mt-6">
                  <ContactList contacts={filteredContacts} />
                </div>
              )}
            </div>

            {/* Add Contact form, taking 1/3 of the space */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-slate-700 mb-4">Add New Contact</h2>
              <AddContactForm onAddContact={handleAddContact} />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default App;