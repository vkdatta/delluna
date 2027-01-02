export const name="vital-signs-fill";
export const id="dl_d72492e721371a66e8d9";
export const url=new URL("../icons/symbols/flags-signs/vital-signs/vital-signs-fill.svg?v=9fad7d78be9f25ffd4f392ced36b914169689e8ae017587ca11a763ea879023b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
