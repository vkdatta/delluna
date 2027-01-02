export const name="urology-fill";
export const id="dl_8559c5a623e330d5e4ae";
export const url=new URL("../icons/health-medical/anatomy-specialties/urology/urology-fill.svg?v=28d011eddb74995808670c2913f74d21d46233a432648f98bb77a8f6bfdf5edc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
