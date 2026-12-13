export const name="add_alt";
export const id="dl_4d661407a44854989a3c";
export const url=new URL("../icons/math/operators/add_alt/add_alt.svg?v=0791d7ba921a540331c11d985476a7923177f9169811f6b095997941f70a187f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
