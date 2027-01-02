export const name="picture-in-picture-center";
export const id="dl_f5d6cced5d012253df3b";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-center/picture-in-picture-center.svg?v=2636e26e9e6fe83ced68a851365b791a9526f12959d274a2bc7d10705a06b40b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
