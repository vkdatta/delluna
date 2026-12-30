export const name="arrow-big-up-dash-duotone";
export const id="dl_cdec1ceaca2d4a2187e0";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up-dash/arrow-big-up-dash-duotone.svg?v=5c2b1457c47e772a18665774e5af866ca40fb1441209d4167a65da7f431ba94e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
