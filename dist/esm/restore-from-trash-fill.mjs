export const name="restore-from-trash-fill";
export const id="dl_6a01f839e400bf12c02a";
export const url=new URL("../icons/ui/actions/restore-from-trash/restore-from-trash-fill.svg?v=6df53948d31a0cf2711185e2e755d556fb3b6617e557fa03988de26ce53ed5e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
