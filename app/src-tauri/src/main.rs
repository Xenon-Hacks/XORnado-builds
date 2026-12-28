// XORnado: the whole app is the page in ../dist. This shell only opens it in a window.
// The same project builds for Windows, macOS, Linux, iOS and Android with Tauri 2.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("XORnado could not start");
}