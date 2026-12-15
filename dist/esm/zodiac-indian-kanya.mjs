export const name="zodiac-indian-kanya";
export const id="dl_b47fc5040570436099cc";
export const url=new URL("../icons/icons/zodiac-indian-kanya/zodiac-indian-kanya.svg?v=bc52b838a21fe196dfe5d4a072f5c6ba65e1dfbbcb6f4ab8f96295c459bd555a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
