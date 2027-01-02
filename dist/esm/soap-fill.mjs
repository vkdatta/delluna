export const name="soap-fill";
export const id="dl_57055462f7a7f5605c2a";
export const url=new URL("../icons/smart-home/appliances-kitchen/soap/soap-fill.svg?v=0d701c78112ef35a87e78c36207787e8eee56486723568e5e349b7eaf81d523a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
