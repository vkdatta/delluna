export const name="dots-three-circle-vertical";
export const id="dl_9d8df1592827405580f8";
export const url=new URL("../icons/ui/menus-navigation/dots-three-circle-vertical/dots-three-circle-vertical.svg?v=3c3ffca56d16ccf17935b19a4fca815aa8580a59bbd8b80544ee09fbf3ccbdc1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
