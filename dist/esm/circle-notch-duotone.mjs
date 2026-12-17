export const name="circle-notch-duotone";
export const id="dl_5f02ab201b3444559c21";
export const url=new URL("../icons/shapes/basic-shapes/circle-notch/circle-notch-duotone.svg?v=2cf92b726380cb0001bdf271173da01fc0d27fc499946fd5a8d8e1f32eca9683",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
