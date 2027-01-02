export const name="watch-button-fill";
export const id="dl_f914b76427cd6a403997";
export const url=new URL("../icons/devices/tablets-wearables/watch-button/watch-button-fill.svg?v=229ace19c6e64b87a3b5b929d73b4ec052f1eb60375656efcd27013fbcd70301",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
