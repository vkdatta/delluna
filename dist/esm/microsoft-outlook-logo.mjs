export const name="microsoft-outlook-logo";
export const id="dl_4c22625dccd1470d8446";
export const url=new URL("../icons/brands/logos/microsoft-outlook-logo/microsoft-outlook-logo.svg?v=a2adbed82c547fe63f11c2a810524ffaf39c3dfbb48af5e9e19649f29fe37a6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
