export const name="minus-square-duotone";
export const id="dl_3640b9c485dc4188a00f";
export const url=new URL("../icons/math/operators/minus-square/minus-square-duotone.svg?v=25599ee34e6177bac92662f1390740197b575b59eaf60ba6d0925d77edde967c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
