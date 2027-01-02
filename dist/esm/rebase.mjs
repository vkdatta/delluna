export const name="rebase";
export const id="dl_8dee0bba89910c9c2ff2";
export const url=new URL("../icons/development/code/rebase/rebase.svg?v=288cbeda8724ef5e4da95d95d23d070f12f381db3908067ec8d2a076c7a3d837",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
