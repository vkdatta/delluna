export const name="call-received-fill";
export const id="dl_fed578fb3e1a20a04377";
export const url=new URL("../icons/communication/calls-contacts/call-received/call-received-fill.svg?v=e14503a88e498a044ec9bd8ef0e9ce8102c8d2365becd6050fa2325b80b98019",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
