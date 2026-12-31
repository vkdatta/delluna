export const name="cake-thin";
export const id="dl_8b410cacfa3a477abc7c";
export const url=new URL("../icons/food-drink/food/cake/cake-thin.svg?v=4c586943ee3473d7409ef77bac28961d03d0068b866185801c213b404d73dd4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
