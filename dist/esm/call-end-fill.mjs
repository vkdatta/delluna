export const name="call-end-fill";
export const id="dl_bc59bfd5e93846c6a991";
export const url=new URL("../icons/communication/calls-contacts/call-end/call-end-fill.svg?v=d1c8b339e58132f1496580e6b330fa95ef0334342993c94dd3dca9c519e37782",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
