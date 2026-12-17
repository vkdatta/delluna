export const name="list-bullets-bold";
export const id="dl_ecbc60937e6541009fb0";
export const url=new URL("../icons/text-editing/lists/list-bullets/list-bullets-bold.svg?v=2de13b3d4a2f892aeb32102ffa4ce94e7bca5e4f4d572f60b40c5a251bfea8b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
