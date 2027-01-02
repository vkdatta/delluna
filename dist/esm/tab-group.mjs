export const name="tab-group";
export const id="dl_f8d1f917607307049880";
export const url=new URL("../icons/ui/windows-tabs/tab-group/tab-group.svg?v=4244c6cdab00acfb45ef8763d888deab0c44b92c6d406dab0490c386ec0724cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
