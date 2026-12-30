export const name="chevron-down-thin";
export const id="dl_9bc5f777bf0a41a491aa";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-down/chevron-down-thin.svg?v=505caa0d9b5023d97c029f3571319f39d27a234ef07fb3eae2e804bb94a8c40d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
