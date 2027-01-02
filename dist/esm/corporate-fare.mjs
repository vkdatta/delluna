export const name="corporate-fare";
export const id="dl_3c6f17cbb5b5cb120da3";
export const url=new URL("../icons/education-work/business-office/corporate-fare/corporate-fare.svg?v=13625d087ee6b36dedd6c0d4122fb52d8ccfa7df44944f7fd845c7c649417674",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
