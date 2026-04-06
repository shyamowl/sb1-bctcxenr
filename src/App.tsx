import { useState } from 'react';
import { GraduationCap, Shield } from 'lucide-react';
import RegistrationForm from './components/RegistrationForm';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [view, setView] = useState<'register' | 'admin'>('register');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-800">Tech Event 2024</h1>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setView('register')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  view === 'register'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Register
              </button>
              <button
                onClick={() => setView('admin')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  view === 'admin'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Admin</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'register' ? <RegistrationForm /> : <AdminDashboard />}
      </main>

      <footer className="mt-12 py-6 text-center text-gray-600">
        <p>Tech Event Registration System</p>
      </footer>
    </div>
  );
}

export default App;
