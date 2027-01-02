export const name="paint-brush-thin";
export const id="dl_7dba1396e07c4fa78010";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush/paint-brush-thin.svg?v=9846ced1f7a3541e5f2d7d05589115fb6bf6bb298246575f0b5c5f38f0015936",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
