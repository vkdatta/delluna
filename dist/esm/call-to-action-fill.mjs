export const name="call-to-action-fill";
export const id="dl_2decd33248f88a89d3d4";
export const url=new URL("../icons/communication/calls-contacts/call-to-action/call-to-action-fill.svg?v=1d08e8a4c993907b2e5203554dca87a0a8eca5a84268f753edf0eb50089c49fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
