export const name="arrow-elbow-up-right-thin";
export const id="dl_55ee4127fe234874bcb9";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-right/arrow-elbow-up-right-thin.svg?v=d608546ab5556ad862216c74b607d3a6c72758a2d183d69cc0d9e6b3abecae91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
