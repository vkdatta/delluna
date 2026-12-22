export const name="3p";
export const id="dl_da6f6e4e393690eb0892";
export const url=new URL("../icons/people/users-accounts/3p/3p.svg?v=4abdbbdf679a42ba2cad41c8faebb2569ebf8153ca98547ed8a3a99e4756a1d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
