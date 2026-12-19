export default {
  id: 'DP002',
  name: 'PowerShell command in a POSIX-shell fence',
  shells: ['bash', 'sh', 'zsh'],
  inspect(line) {
    const match = /^\s*(Get-ChildItem|Set-Location|Write-Host|New-Item|Remove-Item|Invoke-WebRequest)(?:\s|$)/i.exec(line);
    if (!match && !/^\s*\$env:[A-Za-z_][A-Za-z0-9_]*\s*=/.test(line)) return null;
    return {
      message: 'This line looks like PowerShell syntax, but the fence declares a POSIX shell.',
      suggestion: 'Label it powershell or document the equivalent command for the declared shell.'
    };
  }
};
