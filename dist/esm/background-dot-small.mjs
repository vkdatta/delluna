export const name="background-dot-small";
export const id="dl_fcddf529e50d67123cd7";
export const url=new URL("../icons/shapes/lines-dots-patterns/background-dot-small/background-dot-small.svg?v=a4d74c8f245cfcdfd59688802a090195de953e580a50d8e9a9cd6a9fa442ff60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
