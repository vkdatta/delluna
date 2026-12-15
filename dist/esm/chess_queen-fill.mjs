export const name="chess_queen-fill";
export const id="dl_e817a449c6624e7aa80f";
export const url=new URL("../icons/icons/chess_queen/chess_queen-fill.svg?v=3c4bcedd3be00c753723e6477bbda2c70771c7af49b5e35dc367bf6956f41fac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
