// Finds Playwright wherever this workspace has it, and the pre-installed Chromium.
const tries=['playwright','/home/user/mi-color/node_modules/playwright','/home/user/meridian-interface-website/node_modules/playwright'];
let pw=null;for(const t of tries){try{pw=require(t);break}catch(e){}}
if(!pw){console.error('Playwright not found. Tried: '+tries.join(', '));process.exit(2)}
const fs=require('fs');const exe='/opt/pw-browsers/chromium';
exports.launch=()=>pw.chromium.launch(fs.existsSync(exe)?{executablePath:exe}:{});
