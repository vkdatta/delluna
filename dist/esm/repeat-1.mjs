export const name="repeat-1";
export const id="dl_722bc73e51424463afe8";
export const url=new URL("../icons/media/playback-controls/repeat-1/repeat-1.svg?v=0c59a251dffddbf9218f2f4c39ae794fb5bc2192c31b78f5b3997050c44d9bff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
