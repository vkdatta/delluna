export const name="gif_box";
export const id="dl_3b805af9e71ad3d194c7";
export const url=new URL("../icons/media/video-cinema/gif_box/gif_box.svg?v=f735fd0efd0821a49cc1b29d3ec6d95bc6a38367ec4807ef4e74d8ab4911e393",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
