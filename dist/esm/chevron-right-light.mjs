export const name="chevron-right-light";
export const id="dl_0cd384d1bfd843dcbaca";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-right/chevron-right-light.svg?v=005acf6ca80a85353c0108388514cc6519167db8cba9e7c1089210937352fcdc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
