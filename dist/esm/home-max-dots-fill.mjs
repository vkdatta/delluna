export const name="home-max-dots-fill";
export const id="dl_117998d5949572d44301";
export const url=new URL("../icons/smart-home/nest-devices/home-max-dots/home-max-dots-fill.svg?v=222ce238c1fbd6548884b1b354d43036bddb6a0b9ce53664cf4a9ff40fd4f6fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
