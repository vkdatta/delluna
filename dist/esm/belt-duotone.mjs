export const name="belt-duotone";
export const id="dl_8bb68f15e3b94bb4b42d";
export const url=new URL("../icons/leisure/fashion/belt/belt-duotone.svg?v=98de009ebe22aa7f2cfcdeccd0fdefc7169813378da54a2c505b85c49a216d20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
