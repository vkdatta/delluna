export const name="window-closed-fill";
export const id="dl_a38326835686e29aba31";
export const url=new URL("../icons/ui/windows-tabs/window-closed/window-closed-fill.svg?v=7a74c84e15186a44e1a20652d5e9d027ed301d175c85d7fdda01cca83128d516",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
