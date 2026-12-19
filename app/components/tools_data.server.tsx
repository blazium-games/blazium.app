import type { ToolManifest } from "~/types";

const MANIFESTS = {
  cli: "https://cdn.blazium.app/catalog/tools/cli/manifest.json",
  hub: "https://cdn.blazium.app/catalog/tools/hub/manifest.json",
  toolchain: "https://cdn.blazium.app/toolchain/toolchain.json",
  crash_reporter: "https://cdn.blazium.app/crash_reporter/crash_reporter.json",
} as const;

export type ToolName = keyof typeof MANIFESTS;

export async function getLatestToolData(toolName: ToolName) {
  const response = await fetch(MANIFESTS[toolName]);

  if (!response.ok) {
    return null;
  }

  const resData: ToolManifest = await response.json();
  const latestVersion = resData["latest"];
  const latestVersionData = resData["versions"][latestVersion];

  return {
    version: latestVersion,
    ...latestVersionData,
  };
}