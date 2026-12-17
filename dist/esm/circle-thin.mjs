export const name="circle-thin";
export const id="dl_a59656e84a9f484dbd98";
export const url=new URL("../icons/shapes/basic-shapes/circle/circle-thin.svg?v=cb8ed1c926631a95bb730c51cc1a7247d1639b7fed9a6dd8715b4d1fec7300be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
