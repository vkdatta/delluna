export const name="zodiac-indian-mesha";
export const id="dl_39db0dcecafa4772883d";
export const url=new URL("../icons/icons/zodiac-indian-mesha/zodiac-indian-mesha.svg?v=d97508097fcd5e71994b7670816710cb5cb8a618337f42ad800b59f426ef8dba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
