export const name="data_exploration";
export const id="dl_7925022ce02c87bf4e43";
export const url=new URL("../icons/development/code/data_exploration/data_exploration.svg?v=b41422e8cffda3076e066d1a59bc785584a11d636765e233c3c9815b3eea460c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
