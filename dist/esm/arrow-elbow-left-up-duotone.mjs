export const name="arrow-elbow-left-up-duotone";
export const id="dl_b9f9e9fc11634a8692cb";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left-up/arrow-elbow-left-up-duotone.svg?v=5d5370e5093c1fe3d58a369fb7b31861bf5cd32d72755182ed66263dca055b64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
