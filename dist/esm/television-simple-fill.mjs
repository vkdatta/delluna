export const name="television-simple-fill";
export const id="dl_01a7937b14b26ec3a94a";
export const url=new URL("../icons/media/video-cinema/television-simple/television-simple-fill.svg?v=4af25a94e62f009b0b4053cc6271b7a5c97ce0dd9316d32437c6ecc770170c19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
