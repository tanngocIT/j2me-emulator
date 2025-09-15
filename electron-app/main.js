const { app, BrowserWindow } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile("index.html");

  // Start the Java process
  const javaProcess = spawn("java", [
    "-cp",
    path.join(__dirname, "../java/lib/microemulator.jar;../java/bin"),
    "MainEntry",
  ]);

  javaProcess.stdout.on("data", (data) => {
    console.log(`JAVA: ${data}`);
  });

  javaProcess.stderr.on("data", (data) => {
    console.error(`JAVA ERROR: ${data}`);
  });
}

app.whenReady().then(createWindow);
