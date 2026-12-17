export const name="beer";
export const id="dl_0232d09c336b4e109320";
export const url=new URL("../icons/food-drink/drinks/beer/beer.svg?v=571145a1f0f484a83d0ac3a94b765ae4a62e15de6966047248501726bfb80796",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
