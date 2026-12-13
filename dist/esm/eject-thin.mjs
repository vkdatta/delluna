export const name="eject-thin";
export const id="dl_9b7514e3987f40ad9025";
export const url=new URL("../icons/media/playback-controls/eject/eject-thin.svg?v=6f692e35dfe026c26c4f3e1ca52b3a40922a622517be339b8e1ddf04fad90566",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
