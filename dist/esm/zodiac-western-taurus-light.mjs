export const name="zodiac-western-taurus-light";
export const id="dl_00b98a280909428084ed";
export const url=new URL("../icons/icons/zodiac-western-taurus/zodiac-western-taurus-light.svg?v=234cc88d9c209b09087975dde3883f1a1f891e9441d5ec0fb4a4fce93c48df76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
