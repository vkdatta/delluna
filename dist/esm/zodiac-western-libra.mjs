export const name="zodiac-western-libra";
export const id="dl_b489d84af8aa4304aa95";
export const url=new URL("../icons/icons/zodiac-western-libra/zodiac-western-libra.svg?v=9a6b7f260d08c3c64d3f2ceef3ec9d252ca81210baa451156e5266ff3424df5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
