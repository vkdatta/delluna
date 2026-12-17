export const name="policy-fill";
export const id="dl_ad87a175100c53f6e224";
export const url=new URL("../icons/security/shields-protection/policy/policy-fill.svg?v=f9cb2ad3b7853117fc1abc73b7a09562aac2f7d0c5d038f6e25a36c0cd0739ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
