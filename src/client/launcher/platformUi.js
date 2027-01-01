import { hudEnabled } from "./platform.js";

// Apply capabilities before launcher modules capture their controls.
if (!hudEnabled) {
  for (const id of ["btnOverlayMenu", "overlayPickModal", "btnKeybinds", "keybindsModal", "btnGame", "gameModal", "gameShotsRow", "gameShotsNote", "wzOpenHud", "journalHealth", "trayPrefRow"]) {
    document.getElementById(id)?.remove();
  }
  document.getElementById("wzHud")?.closest("li")?.remove();
  const summary = document.getElementById("settingsSub");
  if (summary) summary.textContent = "Journal folder, screenshots, backups, network";
  const intro = document.querySelector("#wizardModal h3 + p");
  if (intro) intro.textContent = "Choose your journal folder and open the app. Start Elite Dangerous before this app.";
}
