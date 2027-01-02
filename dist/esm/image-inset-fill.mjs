export const name="image-inset-fill";
export const id="dl_830ff4eadc7473767072";
export const url=new URL("../icons/media/images-gallery/image-inset/image-inset-fill.svg?v=5ce673e79b15e2f95a27148f912470a209e46e4f35acc212d3551a84c00b2c78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
