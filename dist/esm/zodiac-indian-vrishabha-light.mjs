export const name="zodiac-indian-vrishabha-light";
export const id="dl_23f9bdcbd8544b219b79";
export const url=new URL("../icons/icons/zodiac-indian-vrishabha/zodiac-indian-vrishabha-light.svg?v=c0c697279b37fad0b8e6bcacdb9890c0f5995d367a648e5bd798cee25c118db1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
