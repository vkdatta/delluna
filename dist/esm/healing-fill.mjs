export const name="healing-fill";
export const id="dl_380106c775f186d1b44a";
export const url=new URL("../icons/health-medical/medical-care/healing/healing-fill.svg?v=bf009a828e25929ec2064798839258a232372bc1cd68a60ad6dc41fcb60d18f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
