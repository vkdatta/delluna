export const name="ice-cream-light";
export const id="dl_47c8c223c96e4bf2b2d8";
export const url=new URL("../icons/food-drink/food/ice-cream/ice-cream-light.svg?v=2d6f1be76a3e0ac6ce8fa13095dc5601ce4e67f3287e9709b9a9b08c1cafaf77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
