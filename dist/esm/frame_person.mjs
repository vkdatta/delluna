export const name="frame_person";
export const id="dl_c67a73a5cf89350d523b";
export const url=new URL("../icons/ui/layout-panels/frame_person/frame_person.svg?v=c00e68d50fc9c78bd2697f7b69740f1dd59b8c9a6dbe657721ba51332686a367",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
