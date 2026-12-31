export const name="zodiac-indian-mesha-thin";
export const id="dl_847e70ecfd0242fabca8";
export const url=new URL("../icons/icons/zodiac-indian-mesha/zodiac-indian-mesha-thin.svg?v=a12535757901b5b3797bd0b35b650bbaa9bfe393558ab79d6343799c6f911209",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
