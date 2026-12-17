export const name="hurricane-thin";
export const id="dl_ec988d5b6f72463ebfb0";
export const url=new URL("../icons/nature/weather/hurricane/hurricane-thin.svg?v=4f95269142158b73615a67a403c16b69222ccaccf16692edd8747f46af5197ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
