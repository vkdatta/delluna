export const name="phone-list-fill";
export const id="dl_30e42ad096634967b1f5";
export const url=new URL("../icons/communication/calls-contacts/phone-list/phone-list-fill.svg?v=1eacbacee43cd8e7be6cf2cdd66f07a7e18f6c207f776b673e50c626bd13758c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
