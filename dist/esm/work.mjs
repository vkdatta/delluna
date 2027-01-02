export const name="work";
export const id="dl_bc495da9d3acffa445d1";
export const url=new URL("../icons/education-work/business-office/work/work.svg?v=1140d69b8881cb83625ec6c19a3bbc429520ae88fe95e4a13a11057f4cfee3b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
