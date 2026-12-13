export const name="settings_account_box";
export const id="dl_c17576b572f0d61921c3";
export const url=new URL("../icons/ui/settings/settings_account_box/settings_account_box.svg?v=d454ac7e5560437d5b84d903fb78f61ccf07c35bb209f2016c96bb2d84cce8bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
