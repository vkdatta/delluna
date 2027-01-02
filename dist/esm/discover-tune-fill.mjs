export const name="discover-tune-fill";
export const id="dl_7dfdb2f132e77cc52ee5";
export const url=new URL("../icons/ui/selection-controls/discover-tune/discover-tune-fill.svg?v=a6aa9cd43d61f36880f541e6730697bbc57868d89993c4c2d1b4d478fe5371c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
