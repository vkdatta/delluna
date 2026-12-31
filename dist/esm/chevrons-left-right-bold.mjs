export const name="chevrons-left-right-bold";
export const id="dl_8dd07bd4111a4ea4a8e0";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right/chevrons-left-right-bold.svg?v=0079f19d921c03496e9055ab6ed55b30b60401cf3b4caa9b8b70d9316cced2bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
