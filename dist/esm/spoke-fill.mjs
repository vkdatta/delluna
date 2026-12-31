export const name="spoke-fill";
export const id="dl_b52d95ba5a03e6653a7c";
export const url=new URL("../icons/ui/layout-panels/spoke/spoke-fill.svg?v=1a44208ee199a7973f3f32040a7111d8d6bbfb8948ed44afbb0c93e915ee699b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
