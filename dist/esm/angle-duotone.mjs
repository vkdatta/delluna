export const name="angle-duotone";
export const id="dl_d8b243d2b63c4943886e";
export const url=new URL("../icons/shapes/geometry-vector/angle/angle-duotone.svg?v=786223753c60108093743cedf9f500901c783a1c7ab108a8f0c1dde1f2ef1741",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
