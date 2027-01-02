export const name="subheader-fill";
export const id="dl_6018bc9e92668c8024b8";
export const url=new URL("../icons/text-editing/headings-fonts/subheader/subheader-fill.svg?v=48ec1ad821a0a5d3805db28cc8da7ec2105b9b7476891575655077a007dc3ad4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
