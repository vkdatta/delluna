export const name="turn-sharp-left";
export const id="dl_26c54e0e501da14a6d6d";
export const url=new URL("../icons/arrows/turns-curves/turn-sharp-left/turn-sharp-left.svg?v=0ee677ef00f2418a77e49be5d04687baf4d7266b288d34855cc549d39b2f56c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
