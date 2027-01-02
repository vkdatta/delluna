export const name="camera-roll";
export const id="dl_530e19be4cd65411b2a4";
export const url=new URL("../icons/media/photography-camera/camera-roll/camera-roll.svg?v=31821373afc2a4cf6e512985a8c45b7c3bebfd769351ce01ff23a531f2632825",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
