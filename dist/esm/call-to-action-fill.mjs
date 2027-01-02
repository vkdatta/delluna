export const name="call-to-action-fill";
export const id="dl_2decd33248f88a89d3d4";
export const url=new URL("../icons/communication/calls-contacts/call-to-action/call-to-action-fill.svg?v=9b2d89a8598dcab44bdba30b12bfd6b250b123dd225aa30a6459d395fa0a8e6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
