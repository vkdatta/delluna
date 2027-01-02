export const name="kimi";
export const id="dl_9c2dd11d1a62f2f5d6e6";
export const url=new URL("../icons/brands/logos/kimi/kimi.svg?v=9ff2a25ee9b43d7f76819c93716b903ddc4802b31f665217a9423e7ba3f69fc0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
