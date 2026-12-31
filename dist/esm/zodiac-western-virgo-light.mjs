export const name="zodiac-western-virgo-light";
export const id="dl_5cde7f5adba845f6a2a0";
export const url=new URL("../icons/icons/zodiac-western-virgo/zodiac-western-virgo-light.svg?v=1d960b8595a308a5c1fb694253eb2363f95952261a0b459c62eb81fd19b4776f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
