export const name="waving-hand";
export const id="dl_09b049ef635549ffb3ff";
export const url=new URL("../icons/people/hands-gestures/waving-hand/waving-hand.svg?v=1646b7e3863370602c1bc1a66a4290adb4684dfd89dda9de7839b5e6709cb759",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
