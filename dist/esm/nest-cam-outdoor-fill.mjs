export const name="nest-cam-outdoor-fill";
export const id="dl_0c9ec500bab583cba0ac";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-outdoor/nest-cam-outdoor-fill.svg?v=0b9c23f8eef4022acb9e594f34d38896d06762fdcc0898fb89d1962ef028f2b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
