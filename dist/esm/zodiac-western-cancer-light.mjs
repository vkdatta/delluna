export const name="zodiac-western-cancer-light";
export const id="dl_ec375ac6b61249f4ba12";
export const url=new URL("../icons/icons/zodiac-western-cancer/zodiac-western-cancer-light.svg?v=430efe1551f8581a95d7756525dd35830e65b3be10b642a9dee269ccf712e6b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
