export const name="drag-indicator";
export const id="dl_b53c978fa132e2e6b091";
export const url=new URL("../icons/arrows/move-resize/drag-indicator/drag-indicator.svg?v=91d13cbdc432ef459c3c9653cd6af6c125845a1fcbc7573ac7daf11801d78f1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
