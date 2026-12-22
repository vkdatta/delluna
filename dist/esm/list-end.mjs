export const name="list-end";
export const id="dl_b6da7a1451a247adaf19";
export const url=new URL("../icons/text-editing/lists/list-end/list-end.svg?v=af03429bbcc96ddadd79f7fde04caac3120150860153d860f62d0718a3d29d77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
