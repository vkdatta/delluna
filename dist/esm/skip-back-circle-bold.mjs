export const name="skip-back-circle-bold";
export const id="dl_4ca2e7eeafaf4ec46930";
export const url=new URL("../icons/media/playback-controls/skip-back-circle/skip-back-circle-bold.svg?v=24782b145211b88eeed7652ea81bbb75c051a50bb64c7f707475e22eaea2a0b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
