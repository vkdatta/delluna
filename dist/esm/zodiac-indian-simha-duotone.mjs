export const name="zodiac-indian-simha-duotone";
export const id="dl_0b57e762b92f4eff917e";
export const url=new URL("../icons/icons/zodiac-indian-simha/zodiac-indian-simha-duotone.svg?v=6a8cf0252ff93b6569c74740608a612e395b33b789b1cc139f548b873373daa0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
