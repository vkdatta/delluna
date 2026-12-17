export const name="circle-alert";
export const id="dl_01f6551a34d748c2bbdf";
export const url=new URL("../icons/ui/status-alerts/circle-alert/circle-alert.svg?v=f52e7908e2e091a81ac7044e4bc8ff7b549ab1cd6582bfb2165033f6179744e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
