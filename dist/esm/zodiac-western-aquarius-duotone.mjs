export const name="zodiac-western-aquarius-duotone";
export const id="dl_0abae9bd324a4a3290b8";
export const url=new URL("../icons/icons/zodiac-western-aquarius/zodiac-western-aquarius-duotone.svg?v=6adc6536ea083fdfe57eeec5ee93c4199b43b34067d9cc470ef520dad284b070",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
