export const name="orange-slice";
export const id="dl_2fcc804910a94f488bcd";
export const url=new URL("../icons/food-drink/food/orange-slice/orange-slice.svg?v=565b919b405a903c22f791bf7ef69a33f29b8f3379998d46162267efaa6ebea5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
