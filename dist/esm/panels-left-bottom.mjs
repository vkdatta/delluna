export const name="panels-left-bottom";
export const id="dl_3f95510e33724d44a1c9";
export const url=new URL("../icons/ui/layout-panels/panels-left-bottom/panels-left-bottom.svg?v=6ef7ed942c71bcdba44d54d86847edf9a0b4574381d0a18aa3fff0ee739974a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
