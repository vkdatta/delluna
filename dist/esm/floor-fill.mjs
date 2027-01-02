export const name="floor-fill";
export const id="dl_a9a6a6dea630b7e5feba";
export const url=new URL("../icons/maps-places/buildings/floor/floor-fill.svg?v=8596d5beea9d76dd1eb136e4cf20c8667a237b9b5cc9b9ee40fd0b78ef1b9943",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
