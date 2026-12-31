export const name="zodiac-western-libra-light";
export const id="dl_c487ed7e545b495aaff4";
export const url=new URL("../icons/icons/zodiac-western-libra/zodiac-western-libra-light.svg?v=95fbdd1ae2bafa137ba7c19e7d974675e0943bd05dcb892d79583a33da40c7c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
