export const name="zodiac-scorpio-duotone";
export const id="dl_07ea724d354e4215bdc6";
export const url=new URL("../icons/icons/zodiac-scorpio/zodiac-scorpio-duotone.svg?v=44f858d069b1351631bd0ec55100956d16dd1d815bf10f26c0dbf17f370be902",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
