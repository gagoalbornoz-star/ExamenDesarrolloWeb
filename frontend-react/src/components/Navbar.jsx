import { useState } from 'react';

export default function Navbar({ nombreInstitucion }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const enlaces = [
    { href: '#inicio', texto: 'Inicio' },
    { href: '#institucional', texto: 'Nosotros' },
    { href: '#carreras', texto: 'Oferta Académica' },
    { href: '#galeria', texto: 'Galería' },
    { href: '#contacto', texto: 'Contacto' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-blue-950 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#inicio" className="font-bold text-lg tracking-wide">
          {nombreInstitucion}
        </a>

        <nav className="hidden md:flex space-x-6">
          {enlaces.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-amber-400 transition-colors text-sm font-medium"
            >
              {item.texto}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="md:hidden p-2 rounded hover:bg-blue-900"
          aria-label="Abrir menú"
        >
          ☰
        </button>
      </div>

      {menuAbierto && (
        <nav className="md:hidden bg-blue-900 px-4 pb-4 flex flex-col space-y-2">
          {enlaces.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuAbierto(false)}
              className="py-2 border-b border-blue-800 hover:text-amber-400 text-sm"
            >
              {item.texto}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}