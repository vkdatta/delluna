export const name="tools-flat-head";
export const id="dl_4642dcbb24a160b1ab1a";
export const url=new URL("../icons/tools-energy/hand-tools/tools-flat-head/tools-flat-head.svg?v=6089dfc51a20fe6481fa45bbf766fda56d7ad02a276642d8d308910bccf87827",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
