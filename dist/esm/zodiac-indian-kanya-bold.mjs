export const name="zodiac-indian-kanya-bold";
export const id="dl_0a4567108f194f498ff7";
export const url=new URL("../icons/icons/zodiac-indian-kanya/zodiac-indian-kanya-bold.svg?v=7fcebfb11cabea5a94c7b896c210500614f3512b83ad38792595adbe79af269e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
