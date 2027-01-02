export const name="nest-cam-magnet-mount";
export const id="dl_6afcd122ef10339830ba";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-magnet-mount/nest-cam-magnet-mount.svg?v=bb1e2f74e22b63ef42ea363cce6b06eab4496e1a81aeccc4ba34f268c6619fb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
