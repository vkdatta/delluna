export const name="graphic-eq";
export const id="dl_7207a99fbd2a2425e760";
export const url=new URL("../icons/media/music-audio/graphic-eq/graphic-eq.svg?v=59c22b95db2d577f09711df465b595a3a26b682f6d66d0a6e6a9bca067f215df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
