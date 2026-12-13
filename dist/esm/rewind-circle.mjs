export const name="rewind-circle";
export const id="dl_04e5f7338f0b482fa58e";
export const url=new URL("../icons/media/playback-controls/rewind-circle/rewind-circle.svg?v=567aa68b664e28e0aa9af343abed0db18dbfba5932fc64c5b123fbfddf4cfdf7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
