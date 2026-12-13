export const name="number-square-two-duotone";
export const id="dl_ff37d91401584ef0a270";
export const url=new URL("../icons/math/numbers/number-square-two/number-square-two-duotone.svg?v=0a4344e746ff599ce6b022051b5b17d9f7548bc96a4e1c96735fe3e857a88f1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
