export const name="high-chair";
export const id="dl_995338857aeff994fea5";
export const url=new URL("../icons/smart-home/doors-windows-furniture/high-chair/high-chair.svg?v=cd0124a86852873921eb68a8c0763f5399de5de659d8ac0d903769fd3c66c86d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
