export const name="blind-fill";
export const id="dl_83875dc4a5f599e3da71";
export const url=new URL("../icons/people/accessibility/blind/blind-fill.svg?v=c4f2f92daaa44ef4054400d4a62f800586a9647059c4f2b2ccee6d838a1a0c92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
