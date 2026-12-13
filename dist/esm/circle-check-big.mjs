export const name="circle-check-big";
export const id="dl_bf3701dad76147bc9387";
export const url=new URL("../icons/ui/selection-controls/circle-check-big/circle-check-big.svg?v=36c77e05b3d96bf14f8f2663a696b44a8fd8693af8465cdd95356912eb09fb8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
