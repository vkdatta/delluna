export const name="high-heel";
export const id="dl_98f9bbc7f5414283b56b";
export const url=new URL("../icons/leisure/fashion/high-heel/high-heel.svg?v=a140d48340445be5d0e7d3c71804fca81b0e2dd8ce2846361507093e00152481",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
