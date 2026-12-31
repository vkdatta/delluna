export const name="zodiac-western-ophiuchus";
export const id="dl_d77513d028d24757bafa";
export const url=new URL("../icons/icons/zodiac-western-ophiuchus/zodiac-western-ophiuchus.svg?v=8b3367f8de764f55779340642c2b909dc93786c4fc727a8af78bb70b2a936c8d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
