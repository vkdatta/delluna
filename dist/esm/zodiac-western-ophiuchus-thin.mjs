export const name="zodiac-western-ophiuchus-thin";
export const id="dl_87e8c23fc611453798ca";
export const url=new URL("../icons/icons/zodiac-western-ophiuchus/zodiac-western-ophiuchus-thin.svg?v=0d4e1a3c28242e2758098d819597b43c5832a7f4d62773734fa6ad0438095bea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
