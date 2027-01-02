export const name="storm";
export const id="dl_9d08136e6b4bf68f0b43";
export const url=new URL("../icons/nature/weather/storm/storm.svg?v=27013165efb274f0361aa23970659e5c792521e7e5528f080f1dc1adb2756255",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
