export const name="music-notes-minus-duotone";
export const id="dl_72f9094f8e8c4a0a8679";
export const url=new URL("../icons/media/music-audio/music-notes-minus/music-notes-minus-duotone.svg?v=f7247245cd07f848b96362966c5e8ec22b97fa07473fd3735cb1a7404552da35",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
