export const name="u-turn-right-fill";
export const id="dl_e6095e6cb09980ebfdf0";
export const url=new URL("../icons/arrows/turns-curves/u-turn-right/u-turn-right-fill.svg?v=b770caea193fdc97e06abf5213fc532675f46b7c5d87923d3de01dfe9f1a45b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
