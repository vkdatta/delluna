export const name="photo-prints";
export const id="dl_d4c4e533230ddf71dc25";
export const url=new URL("../icons/media/images-gallery/photo-prints/photo-prints.svg?v=d931e00fc7c9abdef6d2a5f08cc3ae2f270846106358fba5fb5bba855f4caf81",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
