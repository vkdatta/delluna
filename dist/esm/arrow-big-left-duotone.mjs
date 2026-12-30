export const name="arrow-big-left-duotone";
export const id="dl_773fdf573d244353a5eb";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left/arrow-big-left-duotone.svg?v=b89496331f43299ef9a8c94a5b69416879ed2af742fa67e3ecdff44c5e5c55f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
