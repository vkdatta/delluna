export const name="tool-case";
export const id="dl_2774ea49bb3a4b239fd2";
export const url=new URL("../icons/tools-energy/hand-tools/tool-case/tool-case.svg?v=c0be061f759e18930fac72760a07ac6d7cea660f86d6b173c8acb2b34ec46631",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
