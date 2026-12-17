export const name="subheader-fill";
export const id="dl_6018bc9e92668c8024b8";
export const url=new URL("../icons/text-editing/headings-fonts/subheader/subheader-fill.svg?v=b63bb42740938c6d0dcc5a835c88a4a0d3b97ec683fcfea93bc3879b984387aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
