export const name="11mp-fill";
export const id="dl_906b22a937185bb5fac0";
export const url=new URL("../icons/media/photo-megapixels/11mp/11mp-fill.svg?v=c2e63456f259a7307f738ed5dc7c080edd9c1ab3f96fe44f9a03c3368d7684dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
