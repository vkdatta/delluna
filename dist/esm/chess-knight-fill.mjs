export const name="chess-knight-fill";
export const id="dl_c5cb14d36f804c1fa27d";
export const url=new URL("../icons/icons/chess-knight/chess-knight-fill.svg?v=cb4a4f44fc29ba38e22cac3ed792bf3f793a9f7df47246942e3312a2a3da0043",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
