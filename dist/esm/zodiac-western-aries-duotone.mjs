export const name="zodiac-western-aries-duotone";
export const id="dl_b61535cda9b84eccaf8d";
export const url=new URL("../icons/icons/zodiac-western-aries/zodiac-western-aries-duotone.svg?v=8e04d13bc81f96500033c8edd70e5aa0ee009026eaa4446cb85370c8d8a91bd6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
