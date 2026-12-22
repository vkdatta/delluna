export const name="parallelogram-bold";
export const id="dl_91a5ee9d5b314e3096d8";
export const url=new URL("../icons/shapes/basic-shapes/parallelogram/parallelogram-bold.svg?v=5eeabd4105f26293581edf91e23f1cd96d85f726b3071c0f7d95bc5557b7769c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
