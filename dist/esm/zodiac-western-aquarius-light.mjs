export const name="zodiac-western-aquarius-light";
export const id="dl_6492d07e65fe4bf3afe8";
export const url=new URL("../icons/icons/zodiac-western-aquarius/zodiac-western-aquarius-light.svg?v=6de18b48363b2dbb43aba59b907cdda7bfddb1d28f59422a0a420da7699799ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
