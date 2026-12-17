export const name="number-five-duotone";
export const id="dl_5534ffe68da14694b80d";
export const url=new URL("../icons/math/numbers/number-five/number-five-duotone.svg?v=6d1b24b3282b1b848e4eeb535f693db9c92059cfe604614dec1d165206e1938d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
