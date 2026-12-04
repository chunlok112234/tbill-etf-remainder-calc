import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const isDeployWithoutBuild =
  typeof process !== "undefined" &&
  Array.isArray(process.argv) &&
  process.argv.some((arg) =>
    ["deploy", "upload", "preview", "populate-cache"].includes(arg),
  ) &&
  !process.argv.includes("build");

if (
  isDeployWithoutBuild &&
  typeof process.getBuiltinModule === "function"
) {
  const fs = process.getBuiltinModule("node:fs");
  const childProcess = process.getBuiltinModule("node:child_process");
  if (
    fs &&
    childProcess &&
    !fs.existsSync(".open-next/.build/open-next.config.edge.mjs")
  ) {
    childProcess.execSync("npx opennextjs-cloudflare build", {
      stdio: "inherit",
    });
  }
}

const openNextConfig = {
  ...defineCloudflareConfig(),
  buildCommand: "pnpm build:next",
};

export default openNextConfig;
