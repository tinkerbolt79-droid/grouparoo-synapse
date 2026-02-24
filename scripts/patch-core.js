const fs = require('fs');
const path = require('path');

const file = path.resolve(__dirname, '../node_modules/@grouparoo/core/dist/modules/pluginDetails.js');
console.log('File: ', file);
if (fs.existsSync(file)) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('pluginPath = require.resolve(pluginName);')) {
    content = content.replace(
      'pluginPath = require.resolve(pluginName);',
      'pluginPath = require("path").dirname(require.resolve(pluginName));'
    );
    fs.writeFileSync(file, content);
    console.log('content: ', content);
    console.log('Patched pluginDetails.js successfully');
  } else {
    console.log('Target string not found in pluginDetails.js - already patched or different content?');
    console.log('Content snippet:', content.substring(content.indexOf('pluginPath ='), content.indexOf('pluginPath =') + 100));
  }
} else {
  console.error('File not found:', file);
  process.exit(1);
}
