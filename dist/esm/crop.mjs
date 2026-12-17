export const name="crop";
export const id="dl_a26c8003383d4045b7cb";
export const url=new URL("../icons/media/image-editing/crop/crop.svg?v=429a542c259a3a4aac2733095c898d6c276e2c87d0b08d26c0f374fe726f6b13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
