export const name="play-circle-light";
export const id="dl_ed2f02adc15c41fdb3c4";
export const url=new URL("../icons/media/playback-controls/play-circle/play-circle-light.svg?v=2679461f32d5254f108d694d1608f726bd51b0dadc0d610aaff01efa80473344",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
