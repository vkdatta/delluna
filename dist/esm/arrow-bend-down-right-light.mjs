export const name="arrow-bend-down-right-light";
export const id="dl_6864e7d17bf64648ba3c";
export const url=new URL("../icons/arrows/straight/arrow-bend-down-right/arrow-bend-down-right-light.svg?v=0a073dc869bbf4f3dc6b40e19ceaae3c689cbe28f1e7d42658dfbfc31d5db04d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
