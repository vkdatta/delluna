export const name="tab-duplicate-fill";
export const id="dl_b467912e9112695a26dc";
export const url=new URL("../icons/ui/windows-tabs/tab-duplicate/tab-duplicate-fill.svg?v=ea5aa0265ca54d6f311616b329c017f44960ca4d3e45f951ca114781d1dfb1a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
