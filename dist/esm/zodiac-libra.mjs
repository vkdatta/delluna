export const name="zodiac-libra";
export const id="dl_b489d84af8aa4304aa95";
export const url=new URL("../icons/symbols/zodiac-astrology/zodiac-libra/zodiac-libra.svg?v=9bd7448dd39bd629d6062e60081e9ebf739fa24381250cca2426db6c5cc55598",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
