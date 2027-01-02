export const name="flutter-fill";
export const id="dl_482d12974bd17e49210b";
export const url=new URL("../icons/development/code/flutter/flutter-fill.svg?v=0956bf499cce1b59694513fabe98e76e22623e5a90537bcbb8b52118cc318220",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
