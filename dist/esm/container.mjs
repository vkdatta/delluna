export const name="container";
export const id="dl_3ce83f39d5fd40b991f7";
export const url=new URL("../icons/development/code/container/container.svg?v=3c952be7dc0bd5325a9f8d1ce661ffb8fdaf2c9e502d4c56ea3587fd31e24cee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
