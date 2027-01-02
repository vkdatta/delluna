export const name="ac-unit-light";
export const id="dl_befc8afe2171476484a8";
export const url=new URL("../icons/icons-all/ac-unit/ac-unit-light.svg?v=668bd9d7037e147adfbfd0e0531c897737c07b5875e997dc15896a50c552f39e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
