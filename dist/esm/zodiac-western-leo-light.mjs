export const name="zodiac-western-leo-light";
export const id="dl_beefcb73ddfd4a0496d4";
export const url=new URL("../icons/icons/zodiac-western-leo/zodiac-western-leo-light.svg?v=ffa5bcbb0088680e1df80298b251b11958935e08b45beaf6bd1bea6385db16dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
