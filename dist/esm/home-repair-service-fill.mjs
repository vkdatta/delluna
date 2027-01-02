export const name="home-repair-service-fill";
export const id="dl_798539812ac17af86a33";
export const url=new URL("../icons/tools-energy/hand-tools/home-repair-service/home-repair-service-fill.svg?v=d6c7867a8c6d0ab51df6eab4b96c5f4a8efb820125f73056e30a1001ed010c10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
