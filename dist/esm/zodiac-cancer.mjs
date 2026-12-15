export const name="zodiac-cancer";
export const id="dl_bff9ad3980ce448193a0";
export const url=new URL("../icons/icons/zodiac-cancer/zodiac-cancer.svg?v=eaf3aab80a3ddc7eabd24029064505fbb8434d50521dcc1732dae77ed7391a46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
