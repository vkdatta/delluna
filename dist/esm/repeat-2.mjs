export const name="repeat-2";
export const id="dl_a02f61487c534e409d50";
export const url=new URL("../icons/media/playback-controls/repeat-2/repeat-2.svg?v=78cbb6720e88354f4992d0e9a5c7df133f6d4a208eef0153f13e25594046c377",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
