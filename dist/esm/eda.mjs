export const name="eda";
export const id="dl_79a43f914520d4b7da7d";
export const url=new URL("../icons/development/code/eda/eda.svg?v=1be55f7b58b6fdcd27d765b2154e001f15f4f3ac6b0b7cd1b4111d5c16fa2f3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
