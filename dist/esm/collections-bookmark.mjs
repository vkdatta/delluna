export const name="collections-bookmark";
export const id="dl_6ecdb8bea2df2b5ae153";
export const url=new URL("../icons/media/images-gallery/collections-bookmark/collections-bookmark.svg?v=8dbb9c1586c8efa23fd93081c61349d5d98fcfcd02ff13de144ce4cfa32ec443",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
