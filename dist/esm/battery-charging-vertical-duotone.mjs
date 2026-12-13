export const name="battery-charging-vertical-duotone";
export const id="dl_9aaedce1a5e443ae94c9";
export const url=new URL("../icons/mobile/battery/battery-charging-vertical/battery-charging-vertical-duotone.svg?v=4865bce0fb6b36dea4c61407e499cd76c5bb30d59d4525e4404b220b0e081f1c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
