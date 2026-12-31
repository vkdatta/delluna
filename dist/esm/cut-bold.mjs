export const name="cut-bold";
export const id="dl_6c7dbc75216f4e2dacd9";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/cut/cut-bold.svg?v=e5e504d7db1269cbbea533fc12586bf0ef2a4517cd4d775e7844b0d0ed0fe7a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
