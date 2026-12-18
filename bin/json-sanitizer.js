#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const {sanitizeJson} = require('..');

const args = process.argv.slice(2);
const keys = [];
let file;
for (let i = 0; i < args.length; i++) {
	if (args[i] === '--key' || args[i] === '-k') keys.push(args[++i]);
	else if (args[i] === '--help' || args[i] === '-h') {
		console.log('Usage: json-sanitizer [file] [--key extraKey ...]\nReads JSON from file or stdin, writes redacted JSON to stdout.');
		process.exit(0);
	} else file = args[i];
}

try {
	const input = fs.readFileSync(file ?? 0, 'utf8');
	process.stdout.write(sanitizeJson(input, {keys}) + '\n');
} catch (error) {
	console.error(`json-sanitizer: ${error.message}`);
	process.exit(1);
}
