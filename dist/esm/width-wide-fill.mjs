export const name="width-wide-fill";
export const id="dl_eae879af524f6f5eba08";
export const url=new URL("../icons/ui/layout-panels/width-wide/width-wide-fill.svg?v=348293bca7d7bb4a0a3e33988961e263e25b6885cbba7ca6363b0ac2622c9402",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
