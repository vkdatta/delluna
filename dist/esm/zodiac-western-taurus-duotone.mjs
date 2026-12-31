export const name="zodiac-western-taurus-duotone";
export const id="dl_b748fd3707a2498ebea3";
export const url=new URL("../icons/icons/zodiac-western-taurus/zodiac-western-taurus-duotone.svg?v=2e015c27a9b7e9e4eab155221a3fa0ffe976c5e2413535acb5357907b0689366",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
