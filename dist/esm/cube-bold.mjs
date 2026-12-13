export const name="cube-bold";
export const id="dl_a429cca30bfc4ff2b6f6";
export const url=new URL("../icons/shapes/basic-shapes/cube/cube-bold.svg?v=960f01377a6e286fb39507861a01bb0ff6ff8e5f4b1ac0ded92f6f2bec376e91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
