export const name="flag-banner";
export const id="dl_ed328b95e22c4cc1b59b";
export const url=new URL("../icons/symbols/flags-signs/flag-banner/flag-banner.svg?v=897e0a4045268fa933311440f8c67a829b4ab6946f19babdfe1b80fff23c74d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
