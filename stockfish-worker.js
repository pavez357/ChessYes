/* X-Mate - Stockfish 19.0.1. GPL-3.0. */
const STOCKFISH_BASE='https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/';
self.addEventListener('error',event=>{
  try{self.postMessage('X-MATE-ENGINE-ERROR:'+((event.message||'Error interno del motor')+' '+(event.filename||'')+' '+(event.lineno||'')))}catch(_){}
});
try{
  if(self.location.search.includes('asm=1')){
    importScripts(STOCKFISH_BASE+'stockfish-19-asm.js');
  }else{
    self.Module={locateFile:function(path){return STOCKFISH_BASE+path;}};
    importScripts(STOCKFISH_BASE+'stockfish-19-lite-single.js');
  }
}catch(error){
  self.postMessage('X-MATE-ENGINE-ERROR:'+(error.message||String(error)));
}