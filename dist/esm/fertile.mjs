export const name="fertile";
export const id="dl_c270712178fe80771489";
export const url=new URL("../icons/health-medical/anatomy-specialties/fertile/fertile.svg?v=34b98a4032d0f9ce7872a40db4b7148c452941458485e00d8abce391799e97da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
