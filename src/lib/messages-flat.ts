export function flattenMessages(raw: Record<string, unknown>): Record<string, string> {
  const messages: Record<string, string> = {};
  const flatten = (obj: Record<string, unknown>, prefix = '') => {
    for (const [k, v] of Object.entries(obj)) {
      const key = prefix ? `${prefix}.${k}` : k;
      if (typeof v === 'string') messages[key] = v;
      else if (v && typeof v === 'object' && !Array.isArray(v)) {
        flatten(v as Record<string, unknown>, key);
      }
    }
  };
  flatten(raw);
  return messages;
}
