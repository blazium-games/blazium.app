import type { ToolManifest } from "../types";

type Download = ToolManifest["versions"][string]["downloads"][number];

// Keep the portable build out of the updater's installer list. Its metadata
// is published by the signed release job in the same version directory.
export async function hubAppImage(version: string, request = fetch): Promise<Download | null> {
  if (!/^\d+\.\d+\.\d+$/.test(version)) return null;
  const base = `https://cdn.blazium.app/hub/linux/${version}/`;
  const filename = `BlaziumHub-${version}-x86_64.AppImage`;
  const url = base + filename;
  try {
    const response = await request(base + "appimage.json", {
      signal: AbortSignal.timeout(2500),
      redirect: "error",
    });
    if (!response.ok) return null;
    const data: Partial<Download> & { format?: string } = await response.json();
    if (data?.platform !== "linux" || data.arch !== "x86_64" || data.format !== "appimage"
      || data.signing !== "gpg" || data.filename !== filename
      || data.download_url !== url || data.sig_url !== url + ".sig"
      || typeof data.sha256 !== "string" || !/^[a-f0-9]{64}$/i.test(data.sha256)
      || typeof data.size !== "number" || !Number.isSafeInteger(data.size) || data.size <= 0) return null;
    return {
      platform: data.platform, arch: data.arch, filename, download_url: url,
      sig_url: data.sig_url, signing: data.signing, sha256: data.sha256, size: data.size,
    };
  } catch {
    // Older releases, timeouts or malformed metadata must not hide the installers.
    return null;
  }
}
