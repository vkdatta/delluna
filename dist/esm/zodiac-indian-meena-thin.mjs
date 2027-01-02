export const name="zodiac-indian-meena-thin";
export const id="dl_eac20636e7b54964952e";
export const url=new URL("../icons/icons/zodiac-indian-meena/zodiac-indian-meena-thin.svg?v=2b65aeb854c14a0812ce3131946778a8f80bededcba5e8b8457b62195c2b058b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
