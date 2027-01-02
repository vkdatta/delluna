export const name="nest-cam-wall-mount";
export const id="dl_3e9a7c28cd50400b73f9";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-wall-mount/nest-cam-wall-mount.svg?v=027ba09e2bcd8b5adfa8cbd15623c0bd3e7aac20f613c4e09628db8a64efaf6d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
