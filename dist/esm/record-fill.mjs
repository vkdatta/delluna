export const name="record-fill";
export const id="dl_2a8146090d7b4c0988e7";
export const url=new URL("../icons/media/playback-controls/record/record-fill.svg?v=4856d15cda72980c5a126ca596f7867ed3ff749cdd66d6094d874eb33d1c4eb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
