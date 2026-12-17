export const name="zodiac-indian-makara-light";
export const id="dl_805592b75e0b4818965d";
export const url=new URL("../icons/icons/zodiac-indian-makara/zodiac-indian-makara-light.svg?v=8341e1cf257b79f6442949535a7e561287bb740eb84a09147e89289764fe706f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
