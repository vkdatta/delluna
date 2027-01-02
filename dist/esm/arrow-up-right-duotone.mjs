export const name="arrow-up-right-duotone";
export const id="dl_084b2cf640f045f4a194";
export const url=new URL("../icons/arrows/straight/arrow-up-right/arrow-up-right-duotone.svg?v=3708498f6654b58f0d0f5a6cd8004c42f9a977fe7773529239bebb37b2a56883",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
