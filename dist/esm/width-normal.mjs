export const name="width-normal";
export const id="dl_36b177fc84540760b0ef";
export const url=new URL("../icons/ui/layout-panels/width-normal/width-normal.svg?v=ff2642afebb0a0305b874b85bf0b46c66ab1f089598f2de0625df35aa37ec119",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
