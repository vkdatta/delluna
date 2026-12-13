export const name="chevron-first";
export const id="dl_1f18f8eb418e4569ace8";
export const url=new URL("../icons/arrows/chevrons-carets/chevron-first/chevron-first.svg?v=704ee8a69ed7f14fcf2f232525378d8b00d30fc18b37fa491643423d1d8025e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
