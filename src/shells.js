const aliases = new Map([
  ['bash', 'bash'], ['sh', 'sh'], ['zsh', 'zsh'],
  ['powershell', 'powershell'], ['pwsh', 'powershell'], ['ps1', 'powershell'],
  ['cmd', 'cmd'], ['bat', 'cmd'], ['batch', 'cmd']
]);

export const supportedShells = [...new Set(aliases.values())];
export const posixShells = ['bash', 'sh', 'zsh'];

export function normalizeShell(label = '') {
  return aliases.get(label.toLowerCase()) ?? null;
}
