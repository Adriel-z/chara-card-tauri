#![cfg_attr(
	all(not(debug_assertions), target_os = "windows"),
	windows_subsystem = "windows"
)]

use std::sync::atomic::{AtomicBool, Ordering};

use tauri::{AppHandle, Manager};
use tauri_plugin_notification::NotificationExt;

mod app;

/// 运行期状态。
///
/// `resident` 对应设置窗口里的“后台常驻”开关：
/// 打开时关闭主窗口只隐藏到托盘，关闭时真正退出程序。
/// 开关值由前端从 settings.json 读出后通过 `set_resident` 命令同步进来。
#[derive(Default)]
struct AppState {
	resident: AtomicBool,
}

impl AppState {
	fn set_resident(&self, resident: bool) {
		self.resident.store(resident, Ordering::Relaxed);
	}

	fn is_resident(&self) -> bool {
		self.resident.load(Ordering::Relaxed)
	}
}

#[tauri::command]
fn close_splashscreen(app: AppHandle) {
	println!("close-splashscreen");
	// Close splashscreen
	if let Some(splashscreen) = app.get_webview_window("splashscreen") {
		let _ = splashscreen.close();
	}
	// Show main window
	// 注意：release 构建开启了 panic = "abort"，这里不能 unwrap()，
	// 一旦窗口不存在（比如用户先关掉了主窗口）整个进程会直接崩溃。
	if let Some(main) = app.get_webview_window("main") {
		let _ = main.show();
		_ = main.set_focus();
	}
}

#[tauri::command]
fn set_resident(state: tauri::State<'_, AppState>, resident: bool) {
	println!("set_resident: {resident}");
	state.set_resident(resident);
}

fn main() {
	tauri::Builder::default()
		.manage(AppState {
			// 默认常驻：与历史行为一致（关闭窗口即隐藏到托盘）
			resident: AtomicBool::new(true),
		})
		.plugin(tauri_plugin_shell::init())
		.plugin(tauri_plugin_notification::init())
		.plugin(tauri_plugin_single_instance::init(|app, argv, cwd| {
			println!("{}, {argv:?}, {cwd}", app.package_info().name);
			if let Some(main) = app.get_webview_window("main") {
				let _ = main.show();
				let _ = main.set_focus();
			}
			let _ = app
				.notification()
				.builder()
				.title("This app is already running!")
				.body("You can find it in the tray menu.")
				.show();
		}))
		.plugin(tauri_plugin_store::Builder::default().build())
		.plugin(tauri_plugin_dialog::init())
		.plugin(tauri_plugin_updater::Builder::new().build())
		// 设置窗口里的“开机自启”开关依赖这个插件，
		// 之前只在 Cargo.toml / capabilities 里声明了，没有注册，开关实际不生效。
		.plugin(tauri_plugin_autostart::init(
			tauri_plugin_autostart::MacosLauncher::LaunchAgent,
			None,
		))
		// 更新安装完成后前端会调用 relaunch()，对应 tauri-plugin-process 的 restart 命令
		.plugin(tauri_plugin_process::init())
		.on_window_event(|window, event| match event {
			tauri::WindowEvent::CloseRequested { api, .. } => {
				let app = window.app_handle();
				let resident = app.state::<AppState>().is_resident();
				if window.label() == "splashscreen" {
					// 启动画面是 close_splashscreen 主动关闭的一次性窗口，
					// 这里不要拦截，否则它只会被隐藏、一直留在内存里。
					println!("启动画面关闭");
					return;
				}
				// 只有主窗口 + “后台常驻=关闭”才真正退出；
				// 其余情况（含设置窗口、以及常驻开启时）一律隐藏到托盘。
				if window.label() == "main" && !resident {
					println!("后台常驻已关闭，退出程序...");
					api.prevent_close();
					app.exit(0);
				} else {
					println!("窗口关闭，隐藏到托盘...");
					let _ = window.hide();
					api.prevent_close();
				}
			}
			_ => {}
		})
		.setup(|app| {
			let handle = app.handle();
			// 设置任务栏图标
			#[cfg(all(desktop))]
			{
				app::tray::create_tray(handle)?;
			}
			Ok(())
		})
		.invoke_handler(tauri::generate_handler![close_splashscreen, set_resident])
		.run(tauri::generate_context!())
		.expect("error while running tauri application");
}
