export const name="nest-display";
export const id="dl_1ac4eca3ffa555d8bb3d";
export const url=new URL("../icons/smart-home/nest-devices/nest-display/nest-display.svg?v=658fc153f48d159fd71ba36043ce7b0ffeed74d1d28482d3e734e8d688938b3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
