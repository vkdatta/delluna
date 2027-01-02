export const name="mood-bad";
export const id="dl_c117578f815c9d4499a0";
export const url=new URL("../icons/people/faces-emotions/mood-bad/mood-bad.svg?v=c0ab37d1ac01f2ef671ad6dc817dbcea4a5d40252853d54d509b9fdf0188f7d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
