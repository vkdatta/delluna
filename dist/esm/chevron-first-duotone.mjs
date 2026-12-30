export const name="chevron-first-duotone";
export const id="dl_8b252d14b9a3435584fa";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-first/chevron-first-duotone.svg?v=a876a5ca7e5a9a2c7f0b7d4a3119eba8c85b6503858eb044a297e6b98dd149cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
