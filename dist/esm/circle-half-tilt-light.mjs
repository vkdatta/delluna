export const name="circle-half-tilt-light";
export const id="dl_eac70bbb5e12493ea45a";
export const url=new URL("../icons/shapes/basic-shapes/circle-half-tilt/circle-half-tilt-light.svg?v=9ba2b32717649ded4a91ef9000032e74ee00ceaeb745867cd223c2271e8f411e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
