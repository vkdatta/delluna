export const name="google-photos-logo-bold";
export const id="dl_c7e6502df38340a99ce7";
export const url=new URL("../icons/brands/logos/google-photos-logo/google-photos-logo-bold.svg?v=a41c1444f30457820c7cbcce9c7b6622830c7306270535db66f1001aede50728",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
