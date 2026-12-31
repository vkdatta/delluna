export const name="lasso";
export const id="dl_faa967a5e0ae42f6ba9c";
export const url=new URL("../icons/shapes/geometry-vector/lasso/lasso.svg?v=d7a8e408b0f098d99f232dea147385cd6c3ba012ad766797163f5caf83d2fb80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
