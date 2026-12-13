export const name="circle-percent";
export const id="dl_21e444aaf07a4b5cbec2";
export const url=new URL("../icons/math/operators/circle-percent/circle-percent.svg?v=789cda7a5116e05486f627eebc5da7b8026425e6e0666e50985436431c14ea98",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
