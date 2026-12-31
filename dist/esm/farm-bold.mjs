export const name="farm-bold";
export const id="dl_ad49bfd308354c16a1c6";
export const url=new URL("../icons/nature/plants-trees/farm/farm-bold.svg?v=143f199215d360ae16c64f3db704951b3c07a1e01b685128314db19a1a0859ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
