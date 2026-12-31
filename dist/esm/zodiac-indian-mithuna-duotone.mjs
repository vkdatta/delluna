export const name="zodiac-indian-mithuna-duotone";
export const id="dl_4a69c9af4059458cbeec";
export const url=new URL("../icons/icons/zodiac-indian-mithuna/zodiac-indian-mithuna-duotone.svg?v=2a9f512fb655f9e532d9ac708f84cb12798d0bd64f3451defddfbb194660385a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
