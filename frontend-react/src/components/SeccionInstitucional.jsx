export default function SeccionInstitucional({ info }) {
    return (
        <section id="institucional" className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-blue-950">Nuestra Institución</h2>
                    <p className="text-slate-600 mt-2">Identidad, propósito y trayectoria educativa</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-xl font-bold text-blue-900 mb-3">Misión</h3>
                        <p className="text-slate-700 leading-relaxed text-sm">{info.mision}</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-xl font-bold text-blue-900 mb-3">Visión</h3>
                        <p className="text-slate-700 leading-relaxed text-sm">{info.vision}</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-xl font-bold text-blue-900 mb-3">Historia</h3>
                        <p className="text-slate-700 leading-relaxed text-sm">{info.historia}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}