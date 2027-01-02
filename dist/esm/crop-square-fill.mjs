export const name="crop-square-fill";
export const id="dl_28df20efb1853ce282fa";
export const url=new URL("../icons/media/image-editing/crop-square/crop-square-fill.svg?v=b7554da9b1125b09d71cbafad08ab69b26b31ca786caa26d82c75d460260c0f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
