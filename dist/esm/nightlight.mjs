export const name="nightlight";
export const id="dl_0bdd4f032c795c1cdfd7";
export const url=new URL("../icons/smart-home/lighting/nightlight/nightlight.svg?v=aba4d319073668cca35153942bfe1f7301e26a626271932f2c2d88b9fb812591",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
