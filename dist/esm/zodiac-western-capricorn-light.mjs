export const name="zodiac-western-capricorn-light";
export const id="dl_f9f3d650f61b49e8848d";
export const url=new URL("../icons/icons/zodiac-western-capricorn/zodiac-western-capricorn-light.svg?v=5a9bdebf6b9acb58a247e8aad073ac063ebe58180423435861ccbaab0eb7d2f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
