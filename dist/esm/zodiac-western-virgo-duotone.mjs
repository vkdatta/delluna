export const name="zodiac-western-virgo-duotone";
export const id="dl_f698ba3f9ede417480a1";
export const url=new URL("../icons/icons/zodiac-western-virgo/zodiac-western-virgo-duotone.svg?v=15c97c4e4d40c423beb3997acc68d0fbaa4b430281b00c85b6b86601192d6b0a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
