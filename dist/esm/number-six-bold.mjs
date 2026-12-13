export const name="number-six-bold";
export const id="dl_42736af806fd4947ae98";
export const url=new URL("../icons/math/numbers/number-six/number-six-bold.svg?v=973ec80b4861c64b6d05b9e290964062562d2fa6931e67fc89d53c1ec51be977",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
