import type {
  Architecture,
  BuildsData,
  BuildType,
  EditorData,
  OperatingSystem,
  VersionData,
} from "~/types";

const maxAge = 1000 * 60 * 10; // 10 minutes, so that a new release shows up soon
const retryAfter = 1000 * 60; // after a failed update, keep the old list and try again

let buildsData: BuildsData | null = null;
let nextLoad = 0;
let loading: Promise<BuildsData> | null = null;

export async function getBuildsData(): Promise<BuildsData> {
  if (buildsData !== null && Date.now() < nextLoad) {
    return buildsData;
  }

  loading ??= loadBuildsData().finally(() => {
    loading = null;
  });

  // Visitors get the list we have while the new one loads.
  return buildsData ?? loading;
}

async function loadBuildsData(): Promise<BuildsData> {
  const [release, nightly] = await Promise.all([
    getBuildTypeData("release").catch(() => null),
    getBuildTypeData("nightly").catch(() => null),
  ]);

  buildsData = {
    timestamp: Date.now(),
    release: release ?? buildsData?.release ?? [],
    nightly: nightly ?? buildsData?.nightly ?? [],
  };
  nextLoad = Date.now() + (release && nightly ? maxAge : retryAfter);

  return buildsData;
}

export function getVersions(data: BuildsData, type: BuildType) {
  return data[type].map(v => v.version) ?? [];
}

export function getOsList(data: BuildsData, type: BuildType, version: string) {
  return [...new Set(
    data[type]
      .find(v => v.version === version)
      ?.editors
      .map(e => e.os)
  )];
}

export function getArchs(data: BuildsData, type: BuildType, version: string, os: string) {
  return [...new Set(
    data[type]
      .find(v => v.version === version)
      ?.editors
      .filter(e => e.os === os)
      .map(e => e.arch)
      .filter(a => a !== undefined)
  )];
}

export function hasDotnetSupport(data: BuildsData, type: BuildType, version: string, os: string) {
  return data[type]
    .find(v => v.version === version)
    ?.editors
    .filter(e => e.os === os)
    .find(e => e.dotnet !== undefined) !== undefined
}

async function getBuildTypeData(type: BuildType) {
  const response = await fetch(`https://cdn.blazium.app/catalog/versions/${type}.json`);

  if (!response.ok) {
    return null;
  }

  const versionsResData: VersionData[] = await response.json();

  const versions: VersionData[] = [];
  // The static preview has a ten-second request deadline. Fetch small
  // groups in parallel and preserve the ordering of the version index.
  const sorted = sortVersions(versionsResData);
  const limit = 6;
  for (let i = 0; i < sorted.length; i += limit) {
    const batch = await Promise.all(sorted.slice(i, i + limit).map(loadVersion));
    for (const version of batch) {
      if (!version) return null;
      versions.push(version);
    }
  }
  return versions.filter(v => v.editors.length > 0);
}

async function loadVersion(version: VersionData): Promise<VersionData | null> {
  const response = await fetch(version.version_url);

  if (!response.ok) {
    return null;
  }

  const editorsResData: EditorData[] = await response.json();

  const editors: EditorData[] = [];
  for (const editor of editorsResData) {
    const filedata = parseFilename(editor.filename);

    if (!filedata) {
      continue;
    }

    let data = {
      ...editor,
      os: (filedata.os ?? "") as OperatingSystem,
    }
    if (filedata.arch) data.arch = filedata.arch as Architecture;
    if (filedata.dotnet) data.dotnet = filedata.dotnet;

    editors.push(data);
  }

  return { ...version, editors };
}

function parseFilename(filename: string) {
  const baseMatch = filename.match(/\d_(?<info>.+)\.zip/);
  if (!baseMatch || !baseMatch.groups) return null;

  const { info } = baseMatch.groups;
  if (!info) return null;

  // The web editor is not offered.
  if (info.startsWith("web")) return null;

  // Android, Horizon OS, PICO OS
  if (info.startsWith("android")) {
    return {
      os: info,
      arch: undefined,
      dotnet: undefined,
    };
  }

  // macOS
  if (info.startsWith("macos")) {
    return {
      os: "macos",
      arch: undefined,
      dotnet: info.includes("mono"),
    };
  }

  // Windows, Linux
  const matches = info.match(/^(?<os>[a-z]+)(?<dotnet>\.mono)?\.(?<arch>.+)$/);
  if (matches?.groups) {
    return {
      os: matches.groups["os"] ?? null,
      arch: matches.groups["arch"] ?? null,
      dotnet: matches?.groups?.["dotnet"] !== undefined,
    };
  }

  return null;
}

function sortVersions(versions: VersionData[]) {
  return [...versions].sort((a, b) => {
    const aParts = a.version.split('.').map(Number);
    const bParts = b.version.split('.').map(Number);

    for (let i = 0; i < 3; i++) {
      const diff = (bParts[i] ?? 0) - (aParts[i] ?? 0);
      if (diff !== 0) return diff;
    }
    return 0;
  });
}