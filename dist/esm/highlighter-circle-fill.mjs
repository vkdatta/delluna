export const name="highlighter-circle-fill";
export const id="dl_be2a765869d24c9e8c53";
export const url=new URL("../icons/text-editing/formatting/highlighter-circle/highlighter-circle-fill.svg?v=c2ee2cd3df5f01dc9d11490ed50d089ed2b72b057b4d5de8a72f567bdf8f2048",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
