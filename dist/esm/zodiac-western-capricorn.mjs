export const name="zodiac-western-capricorn";
export const id="dl_4315389c79e44f598360";
export const url=new URL("../icons/icons/zodiac-western-capricorn/zodiac-western-capricorn.svg?v=05d4bfba5c0d8568e3a3171ae07c107a048e47ee5aaa8d959aebcb726e4d75d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
