export const name="close-fill";
export const id="dl_1c2c5794d48d5c2af38d";
export const url=new URL("../icons/files-storage/files/icons-svg/close/close-fill.svg?v=d88c325b4459ccde7e44ae1043595acdc44ad7710c4089531c58a1cbc1a1670f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
