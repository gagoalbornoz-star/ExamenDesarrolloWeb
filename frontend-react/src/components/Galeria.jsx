export default function Galeria({ imagenes }) {
    return (
        <section id="galeria" className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-blue-950">Galería Institucional</h2>
                    <p className="text-slate-600 mt-2">Conoce nuestras instalaciones y espacios de aprendizaje</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {imagenes.map((img) => (
                        <figure key={img.id} className="group relative overflow-hidden rounded-xl shadow-sm">
                            <img
                                src={img.url}
                                alt={img.titulo}
                                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white text-sm font-medium">
                                {img.titulo}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}