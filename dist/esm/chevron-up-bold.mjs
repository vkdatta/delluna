export const name="chevron-up-bold";
export const id="dl_600286f5a1744878bb08";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-up/chevron-up-bold.svg?v=84eb7808a391e85d725085f4f45e2f0595a8d0354b1ceb6a8c497028d9c1281f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
