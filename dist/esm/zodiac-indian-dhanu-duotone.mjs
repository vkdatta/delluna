export const name="zodiac-indian-dhanu-duotone";
export const id="dl_c69790de6acf4d6d95d2";
export const url=new URL("../icons/icons/zodiac-indian-dhanu/zodiac-indian-dhanu-duotone.svg?v=2e60462ebfa12114ec149c9a8be342cb7583c49160699344aa586a38f190f3c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
