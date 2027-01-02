export const name="track-changes";
export const id="dl_fb18629d5d03b43f99d3";
export const url=new URL("../icons/ui/cursors-pointers/track-changes/track-changes.svg?v=cf15d8f113551a91f09feac9ea0b5b2ed929ce211f9072ecf48f6ac2fa43f174",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
