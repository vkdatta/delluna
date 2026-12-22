export const name="zodiac-western-cancer-duotone";
export const id="dl_812456f7c4f9492297fb";
export const url=new URL("../icons/icons/zodiac-western-cancer/zodiac-western-cancer-duotone.svg?v=bbce0d0f1c7f559f100179756dcb03b73ae49cb5965dcaae2be4934f9143cea7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
