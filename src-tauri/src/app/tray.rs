use tauri::{
	menu::{Menu, MenuItem},
	tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
	AppHandle, Manager, Runtime,
};

use crate::app;

pub fn create_tray<R: Runtime>(app: &AppHandle<R>) -> tauri::Result<()> {
	let setting = MenuItem::with_id(app, "setting", "设置", true, None::<&str>)?;
	let check_update = MenuItem::with_id(app, "check_update", "检查更新", true, None::<&str>)?;
	let quit = MenuItem::with_id(app, "quit", "退出", true, None::<&str>)?;
	// “设置”原来只创建了菜单项却没有放进菜单，导致 setting 窗口永远打不开
	let menus = Menu::with_items(app, &[&setting, &check_update, &quit])?;

	TrayIconBuilder::with_id("tray")
		.tooltip("证件生成器")
		.icon(app.default_window_icon().unwrap().clone())
		.menu(&menus)
		// 左键留给“显示主窗口”，右键才弹出菜单。
		// 原来这里是 true，左键既弹菜单又执行显示窗口的回调，行为冲突。
		.menu_on_left_click(false)
		.on_menu_event(move |app, event| match event.id.as_ref() {
			"setting" => {
				println!("open setting...");
				if let Some(window) = app.get_webview_window("setting") {
					let _ = window.show();
					let _ = window.set_focus();
				}
			}
			"check_update" => {
				println!("check update ....");
				app::updater::check_update(app.clone());
			}
			"quit" => {
				app.exit(0);
			}
			_ => {}
		})
		.on_tray_icon_event(|tray, event| {
			if let TrayIconEvent::Click {
				button: MouseButton::Left,
        button_state: MouseButtonState::Up,
        ..
      } = event
			{
				let app = tray.app_handle();
				if let Some(window) = app.get_webview_window("main") {
					let _ = window.show();
					let _ = window.set_focus();
				}
			}
		})
		// 不要吞掉错误：托盘创建失败时要能在启动阶段暴露出来
		.build(app)?;

	Ok(())
}
