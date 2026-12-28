// Server capabilities are loaded before the launcher modules in browser and Electron builds.
export const isMac = window.edexoPlatform?.platform === "darwin";
export const hudEnabled = window.edexoPlatform?.hud ?? false;
