export const name="zodiac-indian-meena-duotone";
export const id="dl_dfade1c45b954ec59767";
export const url=new URL("../icons/icons/zodiac-indian-meena/zodiac-indian-meena-duotone.svg?v=7aa2283d045e2526b5bc3923f53d7a33a45595f401ae7e2a27904fe7ed226426",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
