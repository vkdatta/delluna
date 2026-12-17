export const name="arrow-bend-left-up";
export const id="dl_1b0ba6788dba4887910f";
export const url=new URL("../icons/arrows/straight/arrow-bend-left-up/arrow-bend-left-up.svg?v=79c9f3e9d9372e07879565e8dec722d555339c7f499cda83c467a63d36dc26e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
