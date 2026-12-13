export const name="arrow-circle-down-duotone";
export const id="dl_9c1d4448711e428d8b38";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-down/arrow-circle-down-duotone.svg?v=f0dff53a1f563e69f4d01617357dedb9a29c272e2e7aa40ab6b7a7585a7d6ecf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
