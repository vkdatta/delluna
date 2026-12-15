export const name="zodiac-western-aquarius-fill";
export const id="dl_ae6e5beecd2f47e89007";
export const url=new URL("../icons/icons/zodiac-western-aquarius/zodiac-western-aquarius-fill.svg?v=55e6da9ad04b4779a566675fbc8d55010b0a6c9a52fd412024b2250e4058ef37",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
