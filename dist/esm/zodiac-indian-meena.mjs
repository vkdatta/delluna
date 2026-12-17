export const name="zodiac-indian-meena";
export const id="dl_ded2c8866c614723a243";
export const url=new URL("../icons/icons/zodiac-indian-meena/zodiac-indian-meena.svg?v=d5bf1b657e500b1479d4ce0354f9007d56c91339310af59577706ed06ea47837",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
