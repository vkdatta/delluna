export const name="collections-bookmark";
export const id="dl_6ecdb8bea2df2b5ae153";
export const url=new URL("../icons/media/images-gallery/collections-bookmark/collections-bookmark.svg?v=9b6eb43f87bb949ab1dc5d235538dd53e20808907fc859a8694df00b9e678f0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
