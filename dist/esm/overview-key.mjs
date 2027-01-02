export const name="overview-key";
export const id="dl_4c02c321f2dd1d72fe45";
export const url=new URL("../icons/ui/layout-panels/overview-key/overview-key.svg?v=035c522aa967f28a02123454ab6f85126259ac896839633e8466febe79949630",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
