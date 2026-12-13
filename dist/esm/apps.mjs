export const name="apps";
export const id="dl_fcc2ca335c731b35c959";
export const url=new URL("../icons/mobile/apps/apps/apps.svg?v=cf9d9bcf42fbead3fd67db73d26e6c28464f3ea0e5f12a87808ac934049364d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
