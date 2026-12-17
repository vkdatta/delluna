export const name="reset_iso";
export const id="dl_73a77bfca27ff0cc5d5f";
export const url=new URL("../icons/media/photography-camera/reset_iso/reset_iso.svg?v=950d94e61b8796cc1e71f86124ea522780ede8e222c3993c2d497795c5d19963",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
