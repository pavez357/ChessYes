/* X-Mate - Stockfish 19.0.1. GPL-3.0. */
const CDN_BASES=[
  'https://unpkg.com/stockfish@19.0.1/bin/',
  'https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/',
  'https://github.com/nmrugg/stockfish.js/releases/download/v19.0.1/'
];
self.addEventListener('error',event=>{
  try{self.postMessage('X-MATE-ENGINE-ERROR:'+((event.message||'Error interno del motor')+' '+(event.filename||'')+' '+(event.lineno||'')))}catch(_){}
});
if(self.location.search.includes('asm=1')){
  let loaded=false,lastError='';
  for(const base of CDN_BASES){
    try{
      importScripts(base+'stockfish-19-asm.js');
      loaded=true;
      break;
    }catch(error){
      lastError=(error&&error.message)||String(error);
    }
  }
  if(!loaded)self.postMessage('X-MATE-ENGINE-ERROR:No se pudo descargar Stockfish ASM-JS desde los servidores alternativos. '+lastError);
}else{
  const base=CDN_BASES[1];
  try{
    self.Module={locateFile:function(path){return base+path;}};
    importScripts(base+'stockfish-19-lite-single.js');
  }catch(error){
    self.postMessage('X-MATE-ENGINE-ERROR:'+(error.message||String(error)));
  }
}
