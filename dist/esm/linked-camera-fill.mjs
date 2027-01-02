export const name="linked-camera-fill";
export const id="dl_b52c76de13f2aaf85ff7";
export const url=new URL("../icons/media/photography-camera/linked-camera/linked-camera-fill.svg?v=abab96f2ca60f4ccf814311843f4e4160164ed023f8aa59e3edfc930bd1d3dcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
