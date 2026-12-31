export const name="chevrons-left-right-ellipsis-fill";
export const id="dl_2c14b502f1d34acdbbe8";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-fill.svg?v=05ff056b22b24a5564fb5e6744980911c429bea800a185f8e4178bb056c7a019",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
