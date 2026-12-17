export const name="octagon-pause";
export const id="dl_07d9e5076b7f49b5abec";
export const url=new URL("../icons/media/playback-controls/octagon-pause/octagon-pause.svg?v=5f2ed115da7446f3f1c67805a490ee95c0adb92a2317c3a00d0182b36b447da5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
