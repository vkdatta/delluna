export const name="no-stroller";
export const id="dl_cf44c379334bfaed5b26";
export const url=new URL("../icons/transport/cars-road/no-stroller/no-stroller.svg?v=8ecd87c8e3985e515c3e43c86b77e74b5e7b2efc63b9cd7b3d931178f31f2606",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
