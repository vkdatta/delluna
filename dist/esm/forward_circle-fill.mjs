export const name="forward_circle-fill";
export const id="dl_da13e56c8e1b752e2b9f";
export const url=new URL("../icons/media/playback-controls/forward_circle/forward_circle-fill.svg?v=2a480cef80a50c7299a52eaf4ad69b4fdfa3b81de2fc58f29070717e74a60120",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
