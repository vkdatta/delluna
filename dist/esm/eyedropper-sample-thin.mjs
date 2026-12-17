export const name="eyedropper-sample-thin";
export const id="dl_ecbee96e88f949a4a16b";
export const url=new URL("../icons/drawing-design/drawing-tools/eyedropper-sample/eyedropper-sample-thin.svg?v=c9986f23d1ea0aeeacead3a188c180e90d03e436000ea063f5649933c76161e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
