export const name="deskphone-fill";
export const id="dl_e0eaa5d2cb81213b71ef";
export const url=new URL("../icons/communication/calls-contacts/deskphone/deskphone-fill.svg?v=e5648067c5cb0f51eb8d3f2a2f9f342c433683d1ef1c6712687bd235cec83b4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
