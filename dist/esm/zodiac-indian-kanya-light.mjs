export const name="zodiac-indian-kanya-light";
export const id="dl_e9e3bdd9c4fb4f43a70d";
export const url=new URL("../icons/icons/zodiac-indian-kanya/zodiac-indian-kanya-light.svg?v=c1cac46cc86c19c361b0db1d757dd6495c95f70553755f150ceffe9c6fe39788",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
