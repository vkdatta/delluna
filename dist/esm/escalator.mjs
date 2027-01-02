export const name="escalator";
export const id="dl_f217341d41f65c565c0e";
export const url=new URL("../icons/smart-home/doors-windows-furniture/escalator/escalator.svg?v=807c5d1869c99d1a7f38e65f10630a48aef517a67bb08e7e1308fe69bede5ba4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
