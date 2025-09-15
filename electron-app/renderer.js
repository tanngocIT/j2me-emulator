const { ipcRenderer } = require("electron");

let selectedPath = null;

document.getElementById("selectJar").onclick = async () => {
  selectedPath = await ipcRenderer.invoke("choose-jar");
  document.getElementById("selected").textContent = selectedPath || "(none)";
};

document.getElementById("runJar").onclick = async () => {
  if (!selectedPath) return alert("Please select a JAR first.");
  await ipcRenderer.invoke("run-jar", selectedPath);
};
