export const name="armchair";
export const id="dl_6f8722d5620a4af1b1b0";
export const url=new URL("../icons/smart-home/doors-windows-furniture/armchair/armchair.svg?v=84e679a3db03ab592a154bcf20b7e9eb02e22bf956051c9d839c540dd94e61bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
