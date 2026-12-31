export const name="swipe-up";
export const id="dl_6df51cbfaf9ff7595e29";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-up/swipe-up.svg?v=bdfff7961361643fb4c3a61ea1b89eadbb4dda6e766b302fc48ec2c3efa36797",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
