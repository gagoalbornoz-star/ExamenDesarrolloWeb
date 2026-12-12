import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroInicio from './components/HeroInicio';
import SeccionInstitucional from './components/SeccionInstitucional';
import OfertaAcademica from './components/OfertaAcademica';
import Galeria from './components/Galeria';
import Contacto from './components/Contacto';

function App() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/institucion')
      .then((res) => {
        if (!res.ok) throw new Error('Error al conectar con el servidor Laravel');
        return res.json();
      })
      .then((data) => setDatos(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50 text-red-700 p-6">
        <p className="font-semibold">Error: {error}. Verifica que Laravel esté corriendo en el puerto 8000.</p>
      </div>
    );
  }

  if (!datos) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        <p className="text-lg font-medium animate-pulse">Cargando información institucional...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Navbar nombreInstitucion={datos.inicio.nombre} />
      <main>
        <HeroInicio info={datos.inicio} />
        <SeccionInstitucional info={datos.institucional} />
        <OfertaAcademica carreras={datos.carreras} />
        <Galeria imagenes={datos.galeria} />
        <Contacto info={datos.contacto} />
      </main>
    </div>
  );
}

export default App;