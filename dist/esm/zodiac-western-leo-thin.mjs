export const name="zodiac-western-leo-thin";
export const id="dl_0a88f1178fe7431e99a1";
export const url=new URL("../icons/icons/zodiac-western-leo/zodiac-western-leo-thin.svg?v=3534b3db88fd69a5d4bc88368ec6e7983a0f6ff7b92d6d894812b68a2de9c6f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
