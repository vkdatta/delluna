export const name="urology";
export const id="dl_d2b9664dd97d0eeaef60";
export const url=new URL("../icons/health-medical/anatomy-specialties/urology/urology.svg?v=46544edb722a6c3a00605ae0d5ec7dae09ddc6174b2d93e6be4905e9acdb8f4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
