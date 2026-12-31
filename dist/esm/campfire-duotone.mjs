export const name="campfire-duotone";
export const id="dl_fdba204c8db741c1aa6d";
export const url=new URL("../icons/nature/space-landscape-fire/campfire/campfire-duotone.svg?v=4f42f526385398b3871e15ba99e2722c7371a2476efd03f91c2df12b4fc9524c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
