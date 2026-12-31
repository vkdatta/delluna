export const name="vinyl-record-bold";
export const id="dl_07e5e485e713a71a4f2f";
export const url=new URL("../icons/media/music-audio/vinyl-record/vinyl-record-bold.svg?v=081de7b66e0e047737e8a482308759019683ee4e16bcfdfe236284c19d8adcf4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
