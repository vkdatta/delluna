export const name="dialpad-fill";
export const id="dl_60cf0b463e94b6adabfb";
export const url=new URL("../icons/communication/calls-contacts/dialpad/dialpad-fill.svg?v=44c39a6d3859e40afb6d775015edfb8d1a5a84a2404c5757442718bb7f97b6d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
