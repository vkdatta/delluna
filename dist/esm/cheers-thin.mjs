export const name="cheers-thin";
export const id="dl_0c070cb38e384f5dbe2d";
export const url=new URL("../icons/food-drink/drinks/cheers/cheers-thin.svg?v=ab942d4ffbbdb54987335e944f3a7db7f61a5573c49410e7e5a40b0d13b49dab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
