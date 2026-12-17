export const name="washing-machine";
export const id="dl_c859cb526014978e8c02";
export const url=new URL("../icons/smart-home/doors-windows-furniture/washing-machine/washing-machine.svg?v=c98966e69122656274fda9a02998952f47d2aa2bf22ff2170183816ac210a8d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
