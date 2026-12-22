export const name="arrow-fat-line-down";
export const id="dl_0768feb2ea8d4f8aa288";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-down/arrow-fat-line-down.svg?v=f3d569a9568e3631c5dbce203df7618bc3ccd2d721e6ca527e5374f1e937d76a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
