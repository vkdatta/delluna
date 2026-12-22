export const name="border-color-fill";
export const id="dl_fc2d42a19a95efa4d633";
export const url=new URL("../icons/text-editing/tables/border-color/border-color-fill.svg?v=7c4421caf73b6a6765d02ea347a5a44810d7304738b7a5e4cd1bd923274d60c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
