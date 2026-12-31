export const name="zodiac-western-scorpio-thin";
export const id="dl_a35989ed770045579157";
export const url=new URL("../icons/icons/zodiac-western-scorpio/zodiac-western-scorpio-thin.svg?v=372ef7dee8d1573390f0361970298b44db85e457c5ebe2094008bc52c546e2ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
