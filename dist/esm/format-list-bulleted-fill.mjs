export const name="format-list-bulleted-fill";
export const id="dl_ceb58a60651111b818d8";
export const url=new URL("../icons/text-editing/lists/format-list-bulleted/format-list-bulleted-fill.svg?v=e20ab09702bf21c28141ec15c2d137fdf65f6b723818e5d68f80ca4d3cdbd3e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
