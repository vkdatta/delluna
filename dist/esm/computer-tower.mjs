export const name="computer-tower";
export const id="dl_722f9c11227f4ddd9604";
export const url=new URL("../icons/devices/computers/computer-tower/computer-tower.svg?v=8ad89bc94b22c22df1b4d61e468ec5301ad68c522ba8bd067d81b9022d8fc0ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
