export const name="carpenter-fill";
export const id="dl_726bb5a1d55d5cf95d69";
export const url=new URL("../icons/tools-energy/hand-tools/carpenter/carpenter-fill.svg?v=895445cd3206afc0a9aca779a93911156a9e78aaa0ddf3a1bcd8a234a38af9e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
