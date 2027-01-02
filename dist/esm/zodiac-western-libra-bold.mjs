export const name="zodiac-western-libra-bold";
export const id="dl_6d5d24bf791c4c168cbe";
export const url=new URL("../icons/icons/zodiac-western-libra/zodiac-western-libra-bold.svg?v=9bd7448dd39bd629d6062e60081e9ebf739fa24381250cca2426db6c5cc55598",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
