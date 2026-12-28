/* puts the source files into one page: node build.js */
const fs = require('fs'), r = f => fs.readFileSync(__dirname + '/src/' + f, 'utf8').trim();
const js = ['data', 'engine', 'cards', 'art', 'ui'].map(f => r(f + '.js')).join('\n\n');
new Function('"use strict";{' + js + '}');  // stops here on a typo, or on two functions with one name
const face = (name, file, weight) => `@font-face{font-family:"${name}";font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync(__dirname + '/src/fonts/' + file).toString('base64')}) format("woff2")}`;
const fonts = [face('Bowlby One', 'bowlby.woff2', 400), face('Work Sans', 'worksans.woff2', '100 900')].join('\n');
const desc = 'One hockey career, from the junior bus to the Hall of Fame call. Free, in your browser.';
const meta = `<meta property="og:title" content="Shift Work">\n<meta property="og:description" content="${desc}">\n<meta property="og:type" content="website">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-180.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Shift Work">`;
fs.writeFileSync(__dirname + '/index.html', r('shell.html').replace('<!--META-->', () => meta).replace('/*FONTS*/', () => fonts).replace('/*STYLE*/', () => r('style.css')).replace('/*SCRIPT*/', () => js) + '\n');
console.log('index.html', Math.round(fs.statSync(__dirname + '/index.html').size / 1024) + ' KB');
