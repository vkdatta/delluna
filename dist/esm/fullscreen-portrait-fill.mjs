export const name="fullscreen-portrait-fill";
export const id="dl_b455e8af5fea94b10cff";
export const url=new URL("../icons/arrows/expand-collapse/fullscreen-portrait/fullscreen-portrait-fill.svg?v=58d0e68657e582d69869d3f6a8529eba058152fd8d980948b8e6da8d6cf07dbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
