export const name="zodiac-indian-kumbha-duotone";
export const id="dl_2be005d8ff5f4875b916";
export const url=new URL("../icons/icons/zodiac-indian-kumbha/zodiac-indian-kumbha-duotone.svg?v=61cd72f831adac55c03dffb0fc83b989dbd4e7b406213f89105e1399bc64f74a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
