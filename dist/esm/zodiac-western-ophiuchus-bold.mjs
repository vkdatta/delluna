export const name="zodiac-western-ophiuchus-bold";
export const id="dl_01c8a5283ce6411787f3";
export const url=new URL("../icons/icons/zodiac-western-ophiuchus/zodiac-western-ophiuchus-bold.svg?v=b61fdb0b29acc361a4f67b992f3843f8a1a581adb9643751564aff27b3719735",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
