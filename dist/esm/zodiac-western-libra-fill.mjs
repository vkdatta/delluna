export const name="zodiac-western-libra-fill";
export const id="dl_eebdcb8824a146559871";
export const url=new URL("../icons/icons/zodiac-western-libra/zodiac-western-libra-fill.svg?v=325744029fb4fd8602249b223cd5d3e6d85693df4f729c4e71a491147bba2ea7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
