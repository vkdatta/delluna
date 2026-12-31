export const name="chess-pawn";
export const id="dl_aa8bf2390c584f0eaaed";
export const url=new URL("../icons/icons/chess-pawn/chess-pawn.svg?v=1d7724c4f6eb573ecd2481fc54bef99329bcc00c69246207522d12cbe0ebe19a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
