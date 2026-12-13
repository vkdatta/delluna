export const name="grains-slash-light";
export const id="dl_aeacc8f5892a4d84baec";
export const url=new URL("../icons/shapes/basic-shapes/grains-slash/grains-slash-light.svg?v=114c26ec5d7cc587134bec5dcec220e835e865ba1bbf55acaa463ed113d2f2c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
