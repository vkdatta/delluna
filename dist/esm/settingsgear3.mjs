export const name="settingsgear3";
export const id="dl_a893abadf2b847598b21";
export const url=new URL("../icons/ui/settings/settingsgear3/settingsgear3.svg?v=ee7954be0bb04a90761800a24b63ec3c36148a9604761cc2d692bd51cf1da9e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
