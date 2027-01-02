export const name="view-apps";
export const id="dl_6f334b623cbec9c47c04";
export const url=new URL("../icons/ui/layout-panels/view-apps/view-apps.svg?v=1d4b9758b0561ae38b84db9cc8a05e505e3b05e1c1f295ec83a9cb834d263b07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
