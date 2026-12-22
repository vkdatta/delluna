export const name="chess-queen-light";
export const id="dl_763bb33f712d41ee82bf";
export const url=new URL("../icons/icons/chess-queen/chess-queen-light.svg?v=b3eff369875790e994d598ce0d86e6568130532791e7fa01ed3315da134b1468",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
