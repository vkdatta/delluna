export const name="nest-hello-doorbell-fill";
export const id="dl_5c1c66f37f114fb4c525";
export const url=new URL("../icons/smart-home/nest-devices/nest-hello-doorbell/nest-hello-doorbell-fill.svg?v=a7800a572ceabd1f6b34ecea1d644919efc2d7cd3e10e6f59afedead1a47ed45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
