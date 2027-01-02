export const name="mode-off-on-fill";
export const id="dl_b6f504093fe400e20c4c";
export const url=new URL("../icons/ui/display-theme/mode-off-on/mode-off-on-fill.svg?v=345d827ebeb694d75bf75d6881213b30d1a74c87d6af94903432d62544194483",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
