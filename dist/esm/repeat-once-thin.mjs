export const name="repeat-once-thin";
export const id="dl_ad9c1dbfae8b4c0f9433";
export const url=new URL("../icons/media/playback-controls/repeat-once/repeat-once-thin.svg?v=6dbd66c14c07298bc7415191db35a65b6dfc4ebcca9f432b95dbfb1f1581e368",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
