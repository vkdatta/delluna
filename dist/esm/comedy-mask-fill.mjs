export const name="comedy-mask-fill";
export const id="dl_c13e32ab482a0ed7fee1";
export const url=new URL("../icons/leisure/games-toys/comedy-mask/comedy-mask-fill.svg?v=556cb6d21bfd386bf33cfd36633c21f3306cbdf75d499827e694c3b3b0580a14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
