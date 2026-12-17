export const name="zodiac-indian-dhanu-light";
export const id="dl_4c031dc42e4f415fa01c";
export const url=new URL("../icons/icons/zodiac-indian-dhanu/zodiac-indian-dhanu-light.svg?v=44b7f00de78c37d53aa594317edd77e556654050008f3036c15e7e78f7197bda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
