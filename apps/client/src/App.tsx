import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateForm from './pages/CreateForm';
import FillForm from './pages/FillForm';
import Responses from './pages/Responses';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forms/new" element={<CreateForm />} />
          <Route path="/forms/:id/fill" element={<FillForm />} />
          <Route path="/forms/:id/responses" element={<Responses />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;