export const name="arrow-big-right-dash-duotone";
export const id="dl_b6f65652335c40fd8e5a";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right-dash/arrow-big-right-dash-duotone.svg?v=fe436b967476430fe65e36ab3266c5b9bed0c7ef7927afc940d4d12be82321fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
