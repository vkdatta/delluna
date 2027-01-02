export const name="chevrons-left-right-thin";
export const id="dl_c72579b617f148558d33";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right/chevrons-left-right-thin.svg?v=16e7b1df6daa26d1f34830d3fd27095736566e7b77da064bf3ac4c247bbebc5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
