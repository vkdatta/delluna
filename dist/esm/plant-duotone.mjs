export const name="plant-duotone";
export const id="dl_98b0e42b7d7f4527b7aa";
export const url=new URL("../icons/nature/plants-trees/plant/plant-duotone.svg?v=36d1d5f41d065676bafc964857fdfe7255c378f6700b1712ac62c8d47c0263bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
