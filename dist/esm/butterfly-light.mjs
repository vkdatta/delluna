export const name="butterfly-light";
export const id="dl_6475e7df7a694ab8bf03";
export const url=new URL("../icons/nature/animals-insects/butterfly/butterfly-light.svg?v=9a67f323c34fc865996a9872078744db9b27ea5951e8aa0ef293a7264eef49f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
