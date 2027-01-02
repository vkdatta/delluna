export const name="immunology";
export const id="dl_139b10aaf6aba0b18dcc";
export const url=new URL("../icons/health-medical/anatomy-specialties/immunology/immunology.svg?v=fc6509e341bdd43d5ae5b85af5533e204c5e5c83f26e24c962c97e049ac4b059",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
