export const name="bookmarks";
export const id="dl_858088bf514b44faac82";
export const url=new URL("../icons/symbols/ratings-favorites/bookmarks/bookmarks.svg?v=fad493a20a63c923088fd5b768af4d5d2f2a548ddf70a6c54a99bd90ac7e4ddb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
