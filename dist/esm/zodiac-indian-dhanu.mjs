export const name="zodiac-indian-dhanu";
export const id="dl_42cf5b14570043819370";
export const url=new URL("../icons/icons/zodiac-indian-dhanu/zodiac-indian-dhanu.svg?v=36346f61b7a6f129e148196e22cd72c774a3a1897cc5f9ca8e3fd864d8f96e16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
