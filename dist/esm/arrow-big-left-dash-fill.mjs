export const name="arrow-big-left-dash-fill";
export const id="dl_6d9298910fb247509d93";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left-dash/arrow-big-left-dash-fill.svg?v=08b00d3d32e1775390c8488d63b9777bcaafe40049d1152f52d00dd4ad933882",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
