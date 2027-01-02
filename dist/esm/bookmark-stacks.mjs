export const name="bookmark-stacks";
export const id="dl_e14162d6ac002dee610c";
export const url=new URL("../icons/symbols/ratings-favorites/bookmark-stacks/bookmark-stacks.svg?v=0dcefe2d71ad252f3f45145ffcae9c7d4481ed5ebda93b641bf65f43024506d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
