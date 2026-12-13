export const name="arrow-down-right-fill";
export const id="dl_14038537068d4c4fb6dc";
export const url=new URL("../icons/arrows/straight/arrow-down-right/arrow-down-right-fill.svg?v=c6b30e448b4f15a6ffd2d5b85fc9eab14e8056fba2ad16e76d664e96cc82ad86",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
