/* loads the game files into one scope, the way the page does */
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=['data','engine','cards'].map(f=>fs.readFileSync(path.join(__dirname,'../src/'+f+'.js'),'utf8')).join('\n');
const names='TEAMS JUNIORS POS POSKEYS CARDS CARD FINALS LINES MARKS TITLE newGame advance ready view ovr gradeOf headline shortStat chipsOf say money hallText epilogue projection askTrade divTable full mainTeam proSeasons oddsOf market conText rnd P playOut waits endsIt nickname teethLeft recOf statLine tierFor campScore'.split(' ');
vm.runInThisContext(src+`\n;globalThis.FF={${names.join(',')},get G(){return G},set G(v){G=v}};`,{filename:'game.js'});
module.exports=globalThis.FF;
