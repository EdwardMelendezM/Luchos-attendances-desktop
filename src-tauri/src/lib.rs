// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/

// 1. Añadimos los imports necesarios
use tauri::Manager; // Necesario para acceder a path_resolver
use tauri_plugin_opener;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
fn leer_archivo_app(app_handle: tauri::AppHandle, nombre_archivo: String) -> Result<String, String> {
    // 2. Usamos el path_resolver de Tauri.
    // Esto es mucho mejor que home_dir porque Tauri gestiona los permisos por ti.
    let mut ruta = app_handle
        .path().home_dir() // Obtiene el Home del sistema
        .map_err(|e| e.to_string())?;

    // 3. Construimos la ruta: home/apps/archivo
    ruta.push("apps");
    ruta.push(nombre_archivo);

    // 4. Leemos el archivo
    std::fs::read_to_string(ruta).map_err(|e| e.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, leer_archivo_app]) // Registro correcto
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}