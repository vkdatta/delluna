export const name="zodiac-indian-simha-light";
export const id="dl_350813d6a52042859246";
export const url=new URL("../icons/icons/zodiac-indian-simha/zodiac-indian-simha-light.svg?v=52f9573332ee24725ad60905b844a54df38b6a008103ea934e2fe23da4990eb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
