export const name="number-five";
export const id="dl_b04cb8e873e94a078326";
export const url=new URL("../icons/math/numbers/number-five/number-five.svg?v=dcc101e13dcfe49c25c64acd64a6c94516c3868beb55968985c6d91d8debcd79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
