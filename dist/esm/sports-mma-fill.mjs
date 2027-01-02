export const name="sports-mma-fill";
export const id="dl_c13532e62b0ea85d5416";
export const url=new URL("../icons/leisure/sports/sports-mma/sports-mma-fill.svg?v=3142a13f0e5b7887f70297c5ffbd3eb5c542b49da805b75b7eccace8f0e83c03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
