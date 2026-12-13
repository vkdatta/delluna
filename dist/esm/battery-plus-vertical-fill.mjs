export const name="battery-plus-vertical-fill";
export const id="dl_8314b7417c6149b29470";
export const url=new URL("../icons/mobile/battery/battery-plus-vertical/battery-plus-vertical-fill.svg?v=adc45e291bbe64644a00069c9fed72d4f65ff877d2d74d02218664c17dd9c4fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
