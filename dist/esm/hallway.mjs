export const name="hallway";
export const id="dl_399e426630f31e3484c5";
export const url=new URL("../icons/maps-places/buildings/hallway/hallway.svg?v=17a05dd13b32fea139a4fddca8be73da10fe211fb55936a92e2d5d78c82f3fb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
