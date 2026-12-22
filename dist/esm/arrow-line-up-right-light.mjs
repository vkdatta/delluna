export const name="arrow-line-up-right-light";
export const id="dl_82d922d472ab4ba3b98c";
export const url=new URL("../icons/arrows/straight/arrow-line-up-right/arrow-line-up-right-light.svg?v=f70f5ec71a85cee19adc3e3ffbe2182f855dd921efcca8a7cf9df85413216412",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
