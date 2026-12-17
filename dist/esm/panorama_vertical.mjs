export const name="panorama_vertical";
export const id="dl_ff2c426072ff27200eca";
export const url=new URL("../icons/media/images-gallery/panorama_vertical/panorama_vertical.svg?v=64c2a4f5715688d7c948f510cf00fe6c5e5655558dbb617c4497170683e9d138",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
