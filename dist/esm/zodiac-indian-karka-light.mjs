export const name="zodiac-indian-karka-light";
export const id="dl_f5dd1e0bc3f94caa894d";
export const url=new URL("../icons/icons/zodiac-indian-karka/zodiac-indian-karka-light.svg?v=2a526cc45ccda3822a47736ff51d431041145f466ecb2cd233837484e075a937",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
