export const name="tractor-duotone";
export const id="dl_1d26e6be8e8a5b5928cf";
export const url=new URL("../icons/transport/cars-road/tractor/tractor-duotone.svg?v=bf02e1c85a7bbc593317b3ed0757583e602d8cca6e3c8fda997a5a79ce3eb694",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
