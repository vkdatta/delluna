export const name="shrimp";
export const id="dl_ecb60117bf6245e99252";
export const url=new URL("../icons/food-drink/food/shrimp/shrimp.svg?v=17cf70beeea64589dcf1d69257f65f520e4b381f24083de9007f5bd34685a7aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
