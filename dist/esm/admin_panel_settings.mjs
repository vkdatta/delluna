export const name="admin_panel_settings";
export const id="dl_ed94df0f5edbe7b44d1f";
export const url=new URL("../icons/ui/layout-panels/admin_panel_settings/admin_panel_settings.svg?v=68845e98e1970bdb6f87cb403120c66aaaa7245bb2fe757761c81c142d6f5281",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
