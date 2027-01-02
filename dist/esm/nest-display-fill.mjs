export const name="nest-display-fill";
export const id="dl_7e338bc203171bb86e6e";
export const url=new URL("../icons/smart-home/nest-devices/nest-display/nest-display-fill.svg?v=6a4b2ac2c9df2fe17acb247a53a313824ceae22560b0b5773f105f12cacec56a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
