export const name="fullscreen-portrait";
export const id="dl_f02ca7d7dbb1a0bbd39c";
export const url=new URL("../icons/arrows/expand-collapse/fullscreen-portrait/fullscreen-portrait.svg?v=e0c420287235da8b8ca0e76837a7991ce9b7dba49e75a013e67ed14b67cea433",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
