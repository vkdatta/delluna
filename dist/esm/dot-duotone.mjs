export const name="dot-duotone";
export const id="dl_1d1fe3e885314ec3a723";
export const url=new URL("../icons/shapes/lines-dots-patterns/dot/dot-duotone.svg?v=f327cacb61a7737c55df653c0b40c4e3aa323f10b42d756cdf5c275d84313356",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
