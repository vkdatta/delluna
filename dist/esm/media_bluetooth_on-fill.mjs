export const name="media_bluetooth_on-fill";
export const id="dl_b67d734d303aa7637496";
export const url=new URL("../icons/media/video-cinema/media_bluetooth_on/media_bluetooth_on-fill.svg?v=15c84e1ea429238c04f656531d0dfa94968688c62931b1173b1842916cc12049",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
