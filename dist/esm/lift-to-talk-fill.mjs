export const name="lift-to-talk-fill";
export const id="dl_6d568d277c99c4a61aed";
export const url=new URL("../icons/communication/calls-contacts/lift-to-talk/lift-to-talk-fill.svg?v=61a80161f0442d991085e600e054ecb73ce8410d045caeb19ff1809830d301df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
