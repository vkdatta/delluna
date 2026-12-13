export const name="arrow-down-light";
export const id="dl_682b7a3fe6fe49c585d7";
export const url=new URL("../icons/arrows/straight/arrow-down/arrow-down-light.svg?v=f05bddad29e8f49bbca166729a48fa1c2289cc51cbcaf5582f8fbe348cc2ce11",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
