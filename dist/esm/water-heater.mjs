export const name="water-heater";
export const id="dl_4e33a7fb837bcec9a723";
export const url=new URL("../icons/smart-home/appliances-kitchen/water-heater/water-heater.svg?v=eac736fe70e500f75c5b5feee075ae265a93d11bcac78c51167b7e19f1db7b1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
