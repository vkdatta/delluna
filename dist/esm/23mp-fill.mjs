export const name="23mp-fill";
export const id="dl_243403b9ce37ba502156";
export const url=new URL("../icons/media/photo-megapixels/23mp/23mp-fill.svg?v=c83d47d62c537f10f28b52651f9123532d1a46af49fc46135a11691f9df05802",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
