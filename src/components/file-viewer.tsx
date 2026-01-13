import { invoke } from "@tauri-apps/api/core";
import { useState } from 'react';

export default function FileViewer() {
    const [contenido, setContenido] = useState("");
    const [error, setError] = useState("");

    const cargarArchivo = async () => {
        try {
            // IMPORTANTE: El nombre de la propiedad debe ser igual al argumento en Rust
            // Rust: fn leer_archivo_app(..., nombre_archivo: String)
            const data = await invoke('leer_archivo_app', {
                nombreArchivo: 'luchos/repositories/attendances-luchos-desktop/tsconfig.json'
            });

            setContenido(data as string);
            setError("");
        } catch (err) {
            // Tauri devuelve los errores de Rust como strings en el catch
            setError("Error: " + err);
        }
    };

    return (
        <div className="p-4 border border-zinc-200 rounded-xl bg-zinc-50 shadow-inner">
            <div className="flex flex-col gap-4">
                <button
                    onClick={cargarArchivo}
                    className="bg-zinc-900 text-zinc-50 px-4 py-2 rounded-lg font-medium hover:bg-zinc-800 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                    Explorar tsconfig.json
                </button>

                {contenido && (
                    <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                        <p className="text-[10px] font-bold text-zinc-500 mb-1 uppercase tracking-wider">Contenido del archivo:</p>
                        <pre className="p-3 bg-white border border-zinc-200 rounded-lg text-[11px] font-mono overflow-auto max-h-64 text-zinc-700 leading-relaxed shadow-sm">
                            {contenido}
                        </pre>
                    </div>
                )}

                {error && (
                    <div className="p-3 bg-red-50 border border-red-100 rounded-lg animate-in shake-1">
                        <p className="text-red-600 text-xs font-medium">{error}</p>
                    </div>
                )}
            </div>
        </div>
    );
}