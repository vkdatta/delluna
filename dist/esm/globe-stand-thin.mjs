export const name="globe-stand-thin";
export const id="dl_0a329e858cd74cb69abb";
export const url=new URL("../icons/maps-places/globes-world/globe-stand/globe-stand-thin.svg?v=75bd1aa3b07290214fd10ebd224040d49162e0be3ba287f6eb04317cf6e7cfd9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
