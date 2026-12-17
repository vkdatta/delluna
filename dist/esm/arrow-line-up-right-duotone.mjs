export const name="arrow-line-up-right-duotone";
export const id="dl_cf817d30969d4e8b9e83";
export const url=new URL("../icons/arrows/straight/arrow-line-up-right/arrow-line-up-right-duotone.svg?v=8ae2b327a191aa1f8d7e2528adf1006ad810625aa401a30170c75e03356e0675",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
