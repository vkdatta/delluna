export const name="folder-star-light";
export const id="dl_b5c43f3677e1485f98b4";
export const url=new URL("../icons/files-storage/folders/folder-star/folder-star-light.svg?v=b8092d368585054d5d654d8af257fbf4acd314f03eede24b561f2e33a7af8a5b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
