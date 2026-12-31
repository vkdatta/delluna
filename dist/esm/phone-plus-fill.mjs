export const name="phone-plus-fill";
export const id="dl_a46f9b092a2f46d0b4ef";
export const url=new URL("../icons/communication/calls-contacts/phone-plus/phone-plus-fill.svg?v=056d423e4e71be4b2bd68e55516e6f0030be687f3d87b280e2ad09a77eda1e8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
