export const name="zodiac-western-libra-thin";
export const id="dl_a307c78b6cd84ce9bc0c";
export const url=new URL("../icons/icons/zodiac-western-libra/zodiac-western-libra-thin.svg?v=7542f05e28f344ed239f2e07cbb07d7e19696a0065e7aee89b9c936623609820",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
