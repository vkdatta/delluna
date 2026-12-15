export const name="wifi-settings-fill";
export const id="dl_f1e6cb1ab7db4be99acc";
export const url=new URL("../icons/wifi-icons/wifi-settings/wifi-settings-fill.svg?v=c940adcf134da714c2fd944600afa95d1e4ba17c051508f32b09e6da4b96efd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
