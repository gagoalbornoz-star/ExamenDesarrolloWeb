export default function HeroInicio({ info }) {
    return (
        <section id="inicio" className="relative bg-blue-900 text-white">
            <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                    <span className="inline-block bg-amber-500 text-blue-950 font-semibold text-xs uppercase px-3 py-1 rounded-full mb-4">
                        Admisiones Abiertas
                    </span>
                    <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
                        {info.eslogan}
                    </h1>
                    <p className="text-blue-100 text-base md:text-lg mb-8 leading-relaxed">
                        {info.descripcion}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#carreras"
                            className="bg-amber-500 hover:bg-amber-400 text-blue-950 font-bold px-6 py-3 rounded-lg transition"
                        >
                            Ver Oferta Académica
                        </a>
                        <a
                            href="#contacto"
                            className="border border-white hover:bg-white hover:text-blue-950 font-semibold px-6 py-3 rounded-lg transition"
                        >
                            Contáctanos
                        </a>
                    </div>
                </div>
                <div>
                    <img
                        src={info.imagen_principal}
                        alt={info.nombre}
                        className="rounded-xl shadow-2xl w-full h-80 object-cover border-4 border-blue-800"
                    />
                </div>
            </div>
        </section>
    );
}