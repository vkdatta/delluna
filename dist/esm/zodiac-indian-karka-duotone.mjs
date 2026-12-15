export const name="zodiac-indian-karka-duotone";
export const id="dl_ea54ebc119c64f1c882c";
export const url=new URL("../icons/icons/zodiac-indian-karka/zodiac-indian-karka-duotone.svg?v=9b4c8991522892f63f3d71e88a81f1864427678642775d2ba3d24b1e27202b0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
