export const name="living-fill";
export const id="dl_bef50adf47e575d990e1";
export const url=new URL("../icons/smart-home/doors-windows-furniture/living/living-fill.svg?v=3ab9c49638ad53ffc97e25b62ad01c45a462947c464d0a05d9becceaecc49bd0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
