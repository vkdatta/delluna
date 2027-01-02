export const name="watch-vibration";
export const id="dl_79d3ec132569ea4ac573";
export const url=new URL("../icons/devices/tablets-wearables/watch-vibration/watch-vibration.svg?v=373d9fbbaf0658a9e736cd81e0c76fd2945e98878050dc2bb94f35d45a7f8e8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
