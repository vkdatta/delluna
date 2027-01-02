export const name="space-bar";
export const id="dl_2e613d6c08dace9a3ace";
export const url=new URL("../icons/text-editing/formatting/space-bar/space-bar.svg?v=266e052d187b95fcab7e626b0b91abd7fc7757b532cf67840c8454ccb4d370a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
