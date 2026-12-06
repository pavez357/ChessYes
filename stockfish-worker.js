/* X-Mate - Stockfish.js 19.0.1 lite single-threaded loader.
   Engine files are served from the pinned npm release; see THIRD-PARTY-NOTICES.md.
   Stockfish.js is GPL-3.0. */
const STOCKFISH_BASE='https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/';
self.Module={
 locateFile:function(path){
  return STOCKFISH_BASE+path;
 }
};
importScripts(STOCKFISH_BASE+'stockfish-19-lite-single.js');
