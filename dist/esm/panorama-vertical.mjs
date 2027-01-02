export const name="panorama-vertical";
export const id="dl_ff2c426072ff27200eca";
export const url=new URL("../icons/media/images-gallery/panorama-vertical/panorama-vertical.svg?v=42d0a066907e8661fa03f88b0ac58d8164f854a8f6a92257b8091ebc3cbb253c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
