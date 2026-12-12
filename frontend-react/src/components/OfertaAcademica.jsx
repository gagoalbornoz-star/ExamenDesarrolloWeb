export default function OfertaAcademica({ carreras }) {
    return (
        <section id="carreras" className="py-16 bg-slate-100">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-blue-950">Oferta Académica</h2>
                    <p className="text-slate-600 mt-2">Carreras técnicas y tecnológicas orientadas al mercado actual</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {carreras.map((carrera) => (
                        <article
                            key={carrera.id}
                            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition flex flex-col"
                        >
                            <img
                                src={carrera.imagen}
                                alt={carrera.titulo}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-6 flex-1 flex flex-col justify-between">
                                <div>
                                    <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
                                        Duración: {carrera.duracion}
                                    </span>
                                    <h3 className="text-xl font-bold text-blue-950 mt-1 mb-3">
                                        {carrera.titulo}
                                    </h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        {carrera.descripcion}
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}