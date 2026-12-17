export const name="zodiac-western-taurus-fill";
export const id="dl_5ccca784c85342839728";
export const url=new URL("../icons/icons/zodiac-western-taurus/zodiac-western-taurus-fill.svg?v=6325fdfee99ed5d860e5917c7a11149365b37cfde3acbab115775393d47df08c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
