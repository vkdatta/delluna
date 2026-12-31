export const name="divide-thin";
export const id="dl_0db9aaf6688b4ce3b86b";
export const url=new URL("../icons/math/operators/divide/divide-thin.svg?v=d25d1c57f30da803af8f56437296c85571b603414b625c9b34c98ef542819ac6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
