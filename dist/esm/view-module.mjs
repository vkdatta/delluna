export const name="view-module";
export const id="dl_e0e5de5b7221e885d1d7";
export const url=new URL("../icons/ui/layout-panels/view-module/view-module.svg?v=a1b1d18dbf9433c3d967ee774797a40f22d41aaa8f315226ff8aa4393e44280d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
