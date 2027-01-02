export const name="spatial-gallery-fill";
export const id="dl_80a13a3f8082197be9c2";
export const url=new URL("../icons/media/images-gallery/spatial-gallery/spatial-gallery-fill.svg?v=b7db21fb06c43b49b6e0118b79d1a0a40163cdbac5513be8af50bad4f531fd52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
