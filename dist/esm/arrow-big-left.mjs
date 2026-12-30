export const name="arrow-big-left";
export const id="dl_b0cbcdcc1f6447e6a26c";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left/arrow-big-left.svg?v=279af17f9efa59005e515a33a50a8297a4ce3c410ebce9709d356e81df0b59eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
