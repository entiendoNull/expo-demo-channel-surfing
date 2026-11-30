export function orderChannels(fetched: string[], first?: string) {
  const others = fetched.filter((name) => name !== first).sort((a, b) => a.localeCompare(b));
  return first ? [first, ...others] : others;
}
