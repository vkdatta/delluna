export const name="zodiac-western-sagittarius-bold";
export const id="dl_4888bc32ce6c47e6a66e";
export const url=new URL("../icons/icons/zodiac-western-sagittarius/zodiac-western-sagittarius-bold.svg?v=66a7cf9ecf17101e989b2c4697a2ddbfd1d47c971f5043e2f7ef079b2a25469a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
