export const name="lunch-dining";
export const id="dl_cda3ae2805fa332bb042";
export const url=new URL("../icons/food-drink/food/lunch-dining/lunch-dining.svg?v=4a30b75ccac54baa51d4a8839212a8eda03ac553f0efbdad06b620bb46dd90d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
