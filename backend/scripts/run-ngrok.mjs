import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const backend = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.join(backend, "..");
const PORT = process.env.PORT || "5000";

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: options.cwd,
      env: options.env || process.env,
      stdio: "inherit",
      shell: true,
    });
    child.on("error", reject);
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`${command} exited with code ${code}`))
    );
  });
}

console.log("Building frontend...");
await run("npm", ["run", "build"], { cwd: path.join(root, "frontend") });

const server = spawn("node", ["server.js"], {
  cwd: backend,
  env: {
    ...process.env,
    PORT,
    SERVE_FRONTEND: "1",
    POLL_MS: process.env.POLL_MS || "500",
  },
  stdio: "inherit",
  shell: true,
});

let tunnel;
let stopping = false;

async function stop() {
  if (stopping) return;
  stopping = true;
  if (tunnel) tunnel.kill();
  server.kill();
}

process.on("SIGINT", stop);
process.on("SIGTERM", stop);

server.on("exit", (code) => {
  if (!stopping) process.exit(code ?? 0);
});

setTimeout(() => {
  console.log(`Starting ngrok tunnel for localhost:${PORT}...`);
  tunnel = spawn("ngrok", ["http", PORT], {
    cwd: backend,
    env: process.env,
    stdio: "inherit",
    shell: true,
  });
  tunnel.on("error", (error) => {
    console.error("Could not start ngrok. Install the ngrok CLI and run ngrok config add-authtoken.");
    console.error(error.message);
    stop();
  });
  tunnel.on("exit", (code) => {
    if (!stopping && code !== 0) {
      console.error("ngrok exited. Check your ngrok installation and authentication.");
      stop();
    }
  });
}, 2000);
