export const name="360";
export const id="dl_8f247e08b21494a9bcfe";
export const url=new URL("../icons/math/numbers/360/360.svg?v=1a3efa773ac404e5452328fe131e360e247c12c2c9e3916429c216e3ebad1fd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
