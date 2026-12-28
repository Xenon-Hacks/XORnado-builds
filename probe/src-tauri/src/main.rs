// The same app with a self-test added: the page is the shipped one, the test script reports through the window title. Not part of any release.
fn main() {
    let mode = std::env::var("PROBE_ENV").unwrap_or_default();
    let script = format!("window.PROBE_ENV={:?};{}", mode, include_str!("probe.js"));
    tauri::Builder::default()
        .setup(move |app| {
            tauri::WebviewWindowBuilder::new(app, "main", tauri::WebviewUrl::default())
                .title("XORnado")
                .inner_size(600.0, 940.0)
                .min_inner_size(380.0, 560.0)
                .initialization_script(&script)
                .on_document_title_changed(|_w, t| {
                    if let Some(x) = t.strip_prefix("PROBE ") {
                        println!("{x}");
                    }
                    if t == "PROBE-END" {
                        std::process::exit(0)
                    }
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("could not start");
}
