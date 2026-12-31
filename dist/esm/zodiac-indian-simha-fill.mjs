export const name="zodiac-indian-simha-fill";
export const id="dl_72f2f94bee3a41d8acff";
export const url=new URL("../icons/icons/zodiac-indian-simha/zodiac-indian-simha-fill.svg?v=e8cd4ab55f02f75d725a481b238414d51072a0d9d120dec3e6d34a14f3f70391",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
