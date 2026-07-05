'use strict';
const fs   = require('fs');
const path = require('path');
const os   = require('os');

const configDir = path.join(os.homedir(), '.eng0ai-config');

if (!fs.existsSync(configDir)) {
  console.error('');
  console.error('  Error: Eng0AI template config is not installed.');
  console.error('  This template requires the shared Eng0AI build configuration.');
  console.error('');
  console.error('  Fix it by running:');
  console.error('');
  console.error('    git clone https://github.com/Eng0AI/awwwards-template-config.git ~/.eng0ai-config && npm --prefix ~/.eng0ai-config install');
  console.error('');
  console.error('  Then run npm install again.');
  console.error('');
  process.exit(1);
}
