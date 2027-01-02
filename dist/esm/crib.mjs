export const name="crib";
export const id="dl_b8873732f6c409ad8062";
export const url=new URL("../icons/smart-home/doors-windows-furniture/crib/crib.svg?v=d855a2bb1685acc45e9fcaafb674442b83091ce009186a0d923820cae6d84703",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
