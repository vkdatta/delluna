export const name="zodiac-western-capricorn-fill";
export const id="dl_f8948f3b0a9c4d7b84d5";
export const url=new URL("../icons/icons/zodiac-western-capricorn/zodiac-western-capricorn-fill.svg?v=c05a8bb3ef211e11f744b7eb42de265489563b76d713b87bf75afb03da76dffc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
