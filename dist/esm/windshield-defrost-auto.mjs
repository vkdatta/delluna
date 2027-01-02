export const name="windshield-defrost-auto";
export const id="dl_29337a303d28eabe4346";
export const url=new URL("../icons/transport/cars-road/windshield-defrost-auto/windshield-defrost-auto.svg?v=f5a7cb1f6d64034a1acac58365039d701c8b78d888e1cf3e2d5c6ba078fc9d87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
