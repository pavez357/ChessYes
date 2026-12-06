/* X-Mate - Stockfish 19.0.1. WASM con alternativa ASM-JS para navegadores incompatibles. GPL-3.0. */
const STOCKFISH_BASE='https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/';
if(self.location.search.includes('asm=1')){
  importScripts(STOCKFISH_BASE+'stockfish-19-asm.js');
}else{
  self.Module={locateFile:function(path){return STOCKFISH_BASE+path;}};
  importScripts(STOCKFISH_BASE+'stockfish-19-lite-single.js');
}