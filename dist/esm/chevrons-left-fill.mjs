export const name="chevrons-left-fill";
export const id="dl_d2cf0a1d25de4a93b495";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left/chevrons-left-fill.svg?v=140640623478f7125333eb1923c1e43aef5439cf124d979134d1a8905d041636",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
