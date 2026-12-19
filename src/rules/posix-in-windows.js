export default {
  id: 'DP001',
  name: 'POSIX command in a Windows-shell fence',
  shells: ['powershell', 'cmd'],
  inspect(line) {
    const match = /^\s*(export|source)\s+\S/.exec(line);
    if (!match) return null;
    return {
      message: `"${match[1]}" is POSIX-style syntax in this fence. Verify the shell label or provide a native alternative.`,
      suggestion: match[1] === 'export'
        ? 'Use $env:NAME for PowerShell or set NAME=value for cmd.'
        : 'Document the shell-specific activation or initialization command.'
    };
  }
};
