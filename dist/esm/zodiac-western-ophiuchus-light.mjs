export const name="zodiac-western-ophiuchus-light";
export const id="dl_6cb2532674ef4b57b7e0";
export const url=new URL("../icons/icons/zodiac-western-ophiuchus/zodiac-western-ophiuchus-light.svg?v=fe0f880740d62395805b6733cc409a78bd1853eeab147ee5ad28146a7d5de70f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
