export const name="zodiac-indian-kumbha-light";
export const id="dl_26d5ef790ce145b6b7f7";
export const url=new URL("../icons/icons/zodiac-indian-kumbha/zodiac-indian-kumbha-light.svg?v=678d22852f64d7f7e4dc0a1052a9e4343101412df26da04aa51d31927e5d82ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
