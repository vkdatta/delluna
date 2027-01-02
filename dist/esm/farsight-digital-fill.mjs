export const name="farsight-digital-fill";
export const id="dl_ef994d34432db479e687";
export const url=new URL("../icons/smart-home/nest-devices/farsight-digital/farsight-digital-fill.svg?v=e919b4216a28b1396e1971e4cf51ddc7e0ae32a360a9a7445094dcb7ce5c10de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
