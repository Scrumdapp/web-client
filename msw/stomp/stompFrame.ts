// Minimal STOMP 1.2 frame (de)serializer for the MSW mock broker.
// Spec: https://stomp.github.io/stomp-specification-1.2.html

export interface StompFrame {
  command: string;
  headers: Record<string, string>;
  body: string;
}

const NULL = "\0";

function unescapeHeader(value: string): string {
  return value.replace(/\\([\\nrc])/g, (_, c: string) => {
    switch (c) {
      case "n":
        return "\n";
      case "r":
        return "\r";
      case "c":
        return ":";
      default:
        return "\\";
    }
  });
}

function escapeHeader(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r/g, "\\r")
    .replace(/\n/g, "\\n")
    .replace(/:/g, "\\c");
}

function parseFrame(raw: string): StompFrame | null {
  // Frames may be preceded by EOLs (heart-beats)
  const trimmed = raw.replace(/^(\r?\n)+/, "");
  if (trimmed.length === 0) return null;

  const headerEnd = trimmed.search(/\r?\n\r?\n/);
  const head = headerEnd === -1 ? trimmed : trimmed.slice(0, headerEnd);
  const body =
    headerEnd === -1 ? "" : trimmed.slice(headerEnd).replace(/^\r?\n\r?\n/, "");

  const [command, ...headerLines] = head.split(/\r?\n/);
  // CONNECT / CONNECTED frames do not escape header values
  const shouldUnescape = command !== "CONNECT" && command !== "CONNECTED";

  const headers: Record<string, string> = {};
  for (const line of headerLines) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx);
    const value = line.slice(idx + 1);
    // Per spec, only the first occurrence of a repeated header is used
    if (key in headers) continue;
    headers[shouldUnescape ? unescapeHeader(key) : key] = shouldUnescape
      ? unescapeHeader(value)
      : value;
  }

  return { command, headers, body };
}

/**
 * Parses a WebSocket message into zero or more STOMP frames.
 * Messages that only consist of EOLs are heart-beats and yield no frames.
 */
export function parseFrames(data: string): StompFrame[] {
  return data
    .split(NULL)
    .map(parseFrame)
    .filter((it): it is StompFrame => it !== null);
}

export function serializeFrame(frame: StompFrame): string {
  const escape = frame.command !== "CONNECTED";
  const headers = Object.entries(frame.headers)
    .map(([k, v]) =>
      escape ? `${escapeHeader(k)}:${escapeHeader(v)}` : `${k}:${v}`,
    )
    .join("\n");

  return `${frame.command}\n${headers}\n\n${frame.body}${NULL}`;
}

export function byteLength(value: string): number {
  return new TextEncoder().encode(value).byteLength;
}
