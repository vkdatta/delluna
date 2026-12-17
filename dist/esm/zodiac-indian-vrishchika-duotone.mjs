export const name="zodiac-indian-vrishchika-duotone";
export const id="dl_69a321d5ca7947288522";
export const url=new URL("../icons/icons/zodiac-indian-vrishchika/zodiac-indian-vrishchika-duotone.svg?v=eaddfb5615239b7bd2a2875970c447bf0efecb1c30907f85cc6200b5968f159d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
