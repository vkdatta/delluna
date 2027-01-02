export const name="space-dashboard";
export const id="dl_db3985419decd5774168";
export const url=new URL("../icons/ui/layout-panels/space-dashboard/space-dashboard.svg?v=dbbe8c9bb83a54c75cc2963a47d1a8d6980306389588d0919e84c341a96388aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
