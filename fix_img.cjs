const fs = require('fs');
let c = fs.readFileSync('tangerino/src/TangerinoCars.tsx', 'utf8');
c = c.replace(/src="voiture\//g, 'src="https://tangerinocars.com/voiture/');
c = c.replace(/src="lol.png"/g, 'src="https://tangerinocars.com/lol.png"');
c = c.replace(/src='\//g, 'src=\'https://tangerinocars.com/');
fs.writeFileSync('tangerino/src/TangerinoCars.tsx', c);
