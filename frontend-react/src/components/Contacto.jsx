export default function Contacto({ info }) {
    return (
        <footer id="contacto" className="bg-blue-950 text-white pt-16 pb-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold">Contacto</h2>
                    <p className="text-blue-200 mt-2">Estamos listos para resolver tus inquietudes</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left border-b border-blue-900 pb-12">
                    <div className="bg-blue-900/50 p-6 rounded-xl">
                        <h3 className="font-bold text-amber-400 mb-2">Dirección</h3>
                        <p className="text-sm text-blue-100">{info.direccion}</p>
                    </div>

                    <div className="bg-blue-900/50 p-6 rounded-xl">
                        <h3 className="font-bold text-amber-400 mb-2">Correo Electrónico</h3>
                        <p className="text-sm text-blue-100">{info.correo}</p>
                        <p className="text-xs text-blue-300 mt-1">{info.horario}</p>
                    </div>

                    <div className="bg-blue-900/50 p-6 rounded-xl">
                        <h3 className="font-bold text-amber-400 mb-2">Teléfonos</h3>
                        <p className="text-sm text-blue-100">{info.telefono}</p>
                    </div>
                </div>

                <p className="text-center text-xs text-blue-300 mt-8">
                    © {new Date().getFullYear()} ExamenDesarrolloWeb. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}