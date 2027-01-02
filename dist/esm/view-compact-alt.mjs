export const name="view-compact-alt";
export const id="dl_fad8ed396a6dcfff8ea6";
export const url=new URL("../icons/ui/layout-panels/view-compact-alt/view-compact-alt.svg?v=a879dfbccd3018045c4c2839de39d3efdcff9087f8859d3dede3792295597605",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
