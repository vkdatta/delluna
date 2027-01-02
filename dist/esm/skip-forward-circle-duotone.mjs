export const name="skip-forward-circle-duotone";
export const id="dl_7dff53db12f58d68577c";
export const url=new URL("../icons/media/playback-controls/skip-forward-circle/skip-forward-circle-duotone.svg?v=34d03a2a21f7c943db8cd2a96a3c2a1a6473950a3f72aa161501a5d8a4dad524",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
