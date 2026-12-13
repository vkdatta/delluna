export const name="list-start";
export const id="dl_cdd141ad8118466a908e";
export const url=new URL("../icons/text-editing/lists/list-start/list-start.svg?v=3e34de8e4a487aed1bb3eb04c7b171f60dd3b3735ae26856af38c390611c1c89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
