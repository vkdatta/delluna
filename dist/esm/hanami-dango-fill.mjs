export const name="hanami-dango-fill";
export const id="dl_d3118844348edad08da4";
export const url=new URL("../icons/food-drink/food/hanami-dango/hanami-dango-fill.svg?v=a08577649e656f4555b6c4708b82119381329e02d33218e1712e6dc91d928525",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
