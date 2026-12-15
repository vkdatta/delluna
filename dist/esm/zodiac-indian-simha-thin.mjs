export const name="zodiac-indian-simha-thin";
export const id="dl_282a92c6ade642f1a03b";
export const url=new URL("../icons/icons/zodiac-indian-simha/zodiac-indian-simha-thin.svg?v=7fcc988ff7e6b7bbd5e1ce17b221b0f6ffe9cfa9467613aeaf3b11be20893cbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
