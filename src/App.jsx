import { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import ContactList from './components/ContactList';
import SearchBar from './components/SearchBar';
import AddContactForm from './components/AddContactForm';
import Spotlight from './components/Spotlight';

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

  const filteredContacts = allContacts.filter(contact => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    const nameMatch = contact.name.toLowerCase().includes(searchLower);
    const phoneMatch = contact.phone.includes(searchTerm);
    const emailMatch = contact.email.toLowerCase().includes(searchLower);
    return nameMatch || phoneMatch || emailMatch;
  });


  console.log('About to render, isLoading is:', isLoading);

  return (
    <>
      <Toaster position="top-right" />
      {/* Main container with dark background and spotlight effect */}
      <div className="relative min-h-screen bg-gray-900 overflow-x-hidden">
        {/* Spotlight Effect */}
        <Spotlight
          className="absolute -top-40 left-0 md:-top-20 md:left-60 animate-spotlight"
          fill="white"
        />
        
        {/* Grid Pattern Background */}
        <div className="absolute inset-0 pointer-events-none select-none opacity-20">
          <div 
            className="w-full h-full"
            style={{
              backgroundSize: '40px 40px',
              backgroundImage: 'linear-gradient(to right, #374151 1px, transparent 1px), linear-gradient(to bottom, #374151 1px, transparent 1px)'
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          <header className="text-center mb-8">
            <h1 className="text-5xl font-bold text-white mb-2">Contact Manager</h1>
            <p className="text-gray-400 text-lg">Professional Contact Management System</p>
          </header>

          {/* Main content area */}
          <main className="space-y-8">
            {/* Add Contact Button - Top Section */}
            <div className="flex justify-center">
              <AddContactForm onAddContact={handleAddContact} />
            </div>

            {/* Search and Contacts section */}
            <div className="bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-white">My Contacts</h2>
                <span className="text-gray-400 text-sm">
                  {filteredContacts.length} contact{filteredContacts.length !== 1 ? 's' : ''}
                </span>
              </div>
              
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
              
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center space-x-3 text-gray-400">
                    <Loader2 className="h-8 w-8 animate-spin" />
                    <span className="text-lg">Loading contacts...</span>
                  </div>
                </div>
              ) : (
                <div className="mt-6">
                  <ContactList contacts={filteredContacts} />
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default App;