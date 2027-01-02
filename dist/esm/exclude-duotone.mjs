export const name="exclude-duotone";
export const id="dl_dcdddade5f244d96ab71";
export const url=new URL("../icons/math/functions-calculus/exclude/exclude-duotone.svg?v=db007aea04fbab455cca8a3fc72cd756929165df7f11a2c919b9c5f2c05c0faf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
