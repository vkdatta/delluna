export const name="zodiac-indian-dhanu-fill";
export const id="dl_b16d3f864a214989b0c6";
export const url=new URL("../icons/icons/zodiac-indian-dhanu/zodiac-indian-dhanu-fill.svg?v=e2cdefa50b6bb5a81b912d5248efd34d2a3b1fa9c2ceecfcc3a819f9338df283",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
