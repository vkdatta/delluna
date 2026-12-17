export const name="grip-horizontal";
export const id="dl_d19a1f0bf0814b8495a1";
export const url=new URL("../icons/ui/menus-navigation/grip-horizontal/grip-horizontal.svg?v=fc1579e924cfef226c1ed6319a35c6cfcd29e35ea606c37c57145e7cb6d7fb85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
