export const name="modeling-fill";
export const id="dl_d1dc147261fb4535aded";
export const url=new URL("../icons/misc/other/modeling/modeling-fill.svg?v=3cb68a39ae60be05ec937e651a133765eda583728be7c750648ee4ef0ab9c380",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
