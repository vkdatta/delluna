export const name="fragrance-fill";
export const id="dl_223fa70369cae5d57083";
export const url=new URL("../icons/leisure/fashion/fragrance/fragrance-fill.svg?v=e132855bc2b00689afacc0026f292535b193571f4cdf250da36877a21c5013fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
