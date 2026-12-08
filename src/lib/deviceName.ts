// coding-standard: maintained
type Match = [mark: string, name: string];

// Order matters: Edge and Opera also say Chrome, Chrome also says Safari, Android also says Linux.
const browsers: Match[] = [
  ["Edg/", "Edge"],
  ["OPR/", "Opera"],
  ["Firefox/", "Firefox"],
  ["Chrome/", "Chrome"],
  ["Safari/", "Safari"],
];

const systems: Match[] = [
  ["iPhone", "iPhone"],
  ["iPad", "iPad"],
  ["Android", "Android"],
  ["Windows", "Windows"],
  ["Mac OS X", "macOS"],
  ["Linux", "Linux"],
];

const nameIn = (userAgent: string, matches: Match[]) =>
  matches.find(([mark]) => userAgent.includes(mark))?.[1];

/** "Chrome on Windows" from the user agent of a browser. */
export function deviceName(userAgent: string) {
  const browser = nameIn(userAgent, browsers) ?? "Unknown browser";
  const system = nameIn(userAgent, systems);
  return system ? `${browser} on ${system}` : browser;
}
