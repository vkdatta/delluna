export const name="military-tech";
export const id="dl_0f0acd67c73d05fcc085";
export const url=new URL("../icons/leisure/sports/military-tech/military-tech.svg?v=91b3e8b98d3b75c45cf67823ff926a276ae8f72be79211353408990a705dd545",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
