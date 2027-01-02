export const name="pan-tool-alt-fill";
export const id="dl_5ec155ae084bec010fd5";
export const url=new URL("../icons/mobile/gestures-sensors/pan-tool-alt/pan-tool-alt-fill.svg?v=bf69790fe32ce7d3a3d34e3de77db70aef95593f0c38ed612922864cd5cd0301",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
