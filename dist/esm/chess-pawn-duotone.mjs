export const name="chess-pawn-duotone";
export const id="dl_aff93e89702046359c94";
export const url=new URL("../icons/icons/chess-pawn/chess-pawn-duotone.svg?v=08a831f5d5b08d8a4ffb6e5123c4ab5f7a37781d2ab0aa21faaf133fe01c6e20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
