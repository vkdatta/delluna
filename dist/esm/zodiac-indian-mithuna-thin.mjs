export const name="zodiac-indian-mithuna-thin";
export const id="dl_6c483983cf9a4017ae1d";
export const url=new URL("../icons/icons/zodiac-indian-mithuna/zodiac-indian-mithuna-thin.svg?v=324e96e8a79af84daa84ac58486be5d27aece00e1479a56362b369d25197f3e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
