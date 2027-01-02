export const name="nest-detect";
export const id="dl_fad847e75d0de8bade6b";
export const url=new URL("../icons/smart-home/nest-devices/nest-detect/nest-detect.svg?v=40301eb12052ec8d0376cc39d766e41308ac285d09151154f68a8a0422938048",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
