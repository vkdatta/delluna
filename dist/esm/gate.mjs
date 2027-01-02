export const name="gate";
export const id="dl_497549fc5213d8f72829";
export const url=new URL("../icons/smart-home/doors-windows-furniture/gate/gate.svg?v=6cebe5c3aa1db2e6a224368bd6d2207e9c5a9fcb83d6e1133259346d9bc68d7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
