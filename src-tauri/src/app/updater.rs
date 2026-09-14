use tauri::{AppHandle, Manager, Runtime};
use tauri_plugin_dialog::DialogExt;
use tauri_plugin_updater::UpdaterExt;

pub fn check_update<R: Runtime>(app: AppHandle<R>) {
	tauri::async_runtime::spawn(async move {
		let mut builder = app.app_handle().updater_builder();
		if std::env::var("TARGET").unwrap_or_default() == "nsis" {
			// /D sets the default installation directory ($INSTDIR),
			// overriding InstallDir and InstallDirRegKey.
			// It must be the last parameter used in the command line and must not contain any quotes, even if the path contains spaces.
			// Only absolute paths are supported.
			// NOTE: we only need this because this is an integration test and we don't want to install the app in the programs folder
			builder = builder.installer_args(vec![format!(
				"/D={}",
				tauri::utils::platform::current_exe()
					.unwrap()
					.parent()
					.unwrap()
					.display()
			)]);
		}
		let updater = match builder.build() {
			Ok(updater) => updater,
			Err(e) => {
				println!("初始化更新器发生异常：{e}");
				return;
			}
		};

		match updater.check().await {
			Ok(Some(update)) => {
				match update.download_and_install(|_, _| {}, || {}).await {
					Ok(_) => {
						// 安装成功后退出进程，交给安装程序接管
						std::process::exit(0);
					}
					Err(e) => {
						println!("下载并安装发生异常：{e}");
						tauri_plugin_dialog::MessageDialogBuilder::new(
							app.dialog().clone(),
							"警告",
							"下载并安装时发生了错误，请确保可以连接更新服务器",
						)
						.kind(tauri_plugin_dialog::MessageDialogKind::Error)
						.show(|_| {});
					}
				}
			}
			Ok(None) => {
				// 这里原来是 std::process::exit(0)：从托盘菜单点“检查更新”时，
				// 即使当前已是最新版本也会直接退出整个程序。
				println!("当前已是最新版本");
			}
			Err(e) => {
				println!("获取更新发生异常：{e}");
				tauri_plugin_dialog::MessageDialogBuilder::new(
					app.dialog().clone(),
					"警告",
					"获取更新失败，无法连接更新服务（GitHub Gist）",
				)
				.kind(tauri_plugin_dialog::MessageDialogKind::Error)
				.show(|_| {});
			}
		}
	});
}
