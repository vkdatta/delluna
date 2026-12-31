export const name="pepper-duotone";
export const id="dl_07d3dc51560547d69948";
export const url=new URL("../icons/food-drink/food/pepper/pepper-duotone.svg?v=fc3273e4de8bb717efdfa7b59a6a6cae9e0f0a0f3af63bc087178e17d7677f6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
