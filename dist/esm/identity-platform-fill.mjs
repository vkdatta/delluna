export const name="identity-platform-fill";
export const id="dl_e4937068800e093e1044";
export const url=new URL("../icons/development/code/identity-platform/identity-platform-fill.svg?v=8fd5dc1c7dd676922d54fb39f21064b8fcd5c0dff9a704aadade851adf9effb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
