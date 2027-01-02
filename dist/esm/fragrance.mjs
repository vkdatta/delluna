export const name="fragrance";
export const id="dl_41b3826123258e8a8a79";
export const url=new URL("../icons/leisure/fashion/fragrance/fragrance.svg?v=3683b3769ac1aea0d4bb036baf34c4077779738db915e73ca6122c0f4e554d8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
