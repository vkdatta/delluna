export const name="dataset-fill";
export const id="dl_ed0d69a0f67aa9a32e60";
export const url=new URL("../icons/development/code/dataset/dataset-fill.svg?v=676f0803ad03747422b3506dd32ed9e355534c61baa14d09bda5fd2ca349d25b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
