export const name="brightness-3";
export const id="dl_1c4a22eca1bb7b7ea21f";
export const url=new URL("../icons/ui/display-theme/brightness-3/brightness-3.svg?v=d39fd9a94ce0a1ddc183c45e7eb2f1fd7c9b8795b0448efbf08c7d487cdef9a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
