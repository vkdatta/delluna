export const name="arrow-big-right-fill";
export const id="dl_7ec381dda9d94fadb3d8";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right/arrow-big-right-fill.svg?v=7840b3a221a93c3325bd32dc24b999fd431af24fadddda679a122fe10dbba721",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
