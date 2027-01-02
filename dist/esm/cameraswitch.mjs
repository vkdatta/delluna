export const name="cameraswitch";
export const id="dl_cac5666af51561b05368";
export const url=new URL("../icons/media/photography-camera/cameraswitch/cameraswitch.svg?v=2d5e919a55550a20b6789d007fcbce4a47941314ec80f0f30b0078b56727a294",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
