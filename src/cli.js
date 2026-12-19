#!/usr/bin/env node
import { readFile, lstat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { scanMarkdown, rules, supportedShells } from './index.js';
import { normalizeShell } from './shells.js';

const help = `DocMtrix 0.1.0

Usage: docmtrix [--json] [--require bash,powershell] FILE.md [FILE.md ...]
       docmtrix --list-rules
       docmtrix --help

Checks explicitly named Markdown files without executing their content.
Required shells apply only to <!-- docmtrix:step NAME --> markers.
Default required shells: bash,powershell
Supported shell labels: ${supportedShells.join(', ')}
Exit codes: 0 clean; 1 findings; 2 input/usage error.`;

async function main(args) {
  if (args.length === 1 && args[0] === '--help') {
    console.log(help); return 0;
  }
  if (args.length === 1 && args[0] === '--list-rules') {
    for (const rule of rules) console.log(`${rule.id}  ${rule.name}`);
    console.log('DP003  Detached step marker\nDP004  Unrecognized shell label\nDP005  Missing required shell variant');
    return 0;
  }
  let json = false;
  let requireShells = ['bash', 'powershell'];
  const files = [];
  let literal = false;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (!literal && arg === '--') { literal = true; continue; }
    if (!literal && arg === '--json') { json = true; continue; }
    if (!literal && arg === '--require') {
      requireShells = (args[++i] ?? '').split(',').map(value => value.trim());
      if (requireShells.some(shell => !normalizeShell(shell))) throw new Error('Invalid --require shell list.');
      continue;
    }
    if (!literal && arg.startsWith('-')) throw new Error(`Unknown option: ${arg}`);
    files.push(arg);
  }
  if (!files.length) throw new Error('Provide at least one Markdown file. Use --help for usage.');
  const results = [];
  const seenPaths = new Set();
  for (const file of files) {
    if (!['.md', '.markdown'].includes(extname(file).toLowerCase())) {
      throw new Error(`Not a Markdown file: ${file}`);
    }
    const path = resolve(file);
    if (seenPaths.has(path)) continue;
    seenPaths.add(path);
    const info = await lstat(path);
    if (!info.isFile() || info.size > 5 * 1024 * 1024) {
      throw new Error(`Expected a regular Markdown file no larger than 5 MiB: ${file}`);
    }
    const content = await readFile(path, 'utf8');
    results.push(scanMarkdown(content, { file, requireShells }));
  }
  const findings = results.flatMap(result => result.findings);
  if (json) {
    console.log(JSON.stringify({ schemaVersion: 1, files: results, totalFindings: findings.length }, null, 2));
  } else {
    for (const finding of findings) {
      console.log(`${JSON.stringify(finding.file)}:${finding.line} [${finding.rule}] ${finding.message}`);
      console.log(`  Suggestion: ${finding.suggestion}`);
    }
    console.log(`DocMtrix: ${results.length} file(s), ${findings.length} finding(s)`);
  }
  return findings.length ? 1 : 0;
}

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  console.error(`DocMtrix: ${error.message}`);
  process.exitCode = 2;
}
