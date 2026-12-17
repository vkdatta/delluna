export const name="zodiac-indian-kanya-duotone";
export const id="dl_983d730d53c2457da2d2";
export const url=new URL("../icons/icons/zodiac-indian-kanya/zodiac-indian-kanya-duotone.svg?v=2bab5aef920eb1b6dd1f64aacbebc8bbfd9b389d25cca297b3577cad9c48c294",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
