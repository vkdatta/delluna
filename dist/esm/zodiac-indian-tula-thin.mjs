export const name="zodiac-indian-tula-thin";
export const id="dl_71dc84840fb041f7b559";
export const url=new URL("../icons/icons/zodiac-indian-tula/zodiac-indian-tula-thin.svg?v=e22a0284441ca58d7398c43cd2bab3aa5a5bfb87000f5e7aa2739325e1b7a3dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
