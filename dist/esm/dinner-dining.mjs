export const name="dinner-dining";
export const id="dl_5e9990a98157cdc6e4a7";
export const url=new URL("../icons/food-drink/food/dinner-dining/dinner-dining.svg?v=43ec27b64b01b251ef0079e1331671aa79f7583777476242a2ff61ce4edf795b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
