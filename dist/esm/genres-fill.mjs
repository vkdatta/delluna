export const name="genres-fill";
export const id="dl_2973b1e8b9991106cdcb";
export const url=new URL("../icons/media/music-audio/genres/genres-fill.svg?v=544f34bfcc8ff818e3e084a38da025274038a47c84575ec8e9f3fff144079731",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
