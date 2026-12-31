export const name="toggle-right-fill";
export const id="dl_54ded8ddd921f907fa1f";
export const url=new URL("../icons/ui/selection-controls/toggle-right/toggle-right-fill.svg?v=470804a709f3f25922ed8083476ef1d6ef749e50e52b5e42cc0cd5cf12944710",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
