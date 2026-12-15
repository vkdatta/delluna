export const name="zodiac-western-pisces-light";
export const id="dl_18e67ee09033422ea1bc";
export const url=new URL("../icons/icons/zodiac-western-pisces/zodiac-western-pisces-light.svg?v=25689484a428414af8f232f9fd07b38bea1f6caa11dd0f15ff643aaf35e8f80d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
