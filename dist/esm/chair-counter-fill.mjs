export const name="chair-counter-fill";
export const id="dl_782b3d71310ba5409ce7";
export const url=new URL("../icons/smart-home/doors-windows-furniture/chair-counter/chair-counter-fill.svg?v=aa7aef5f6784fbea4107f2d26518c2f9bc8729db8965b74958e41ef0fd2dd7c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
