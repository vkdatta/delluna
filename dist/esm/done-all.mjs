export const name="done-all";
export const id="dl_4279d37f38c43d0fe5b7";
export const url=new URL("../icons/ui/actions/done-all/done-all.svg?v=c3f216623e2e96ac8671d31b20ea62c1a800491f5e098eaa8dc97eeae7f72aa8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
