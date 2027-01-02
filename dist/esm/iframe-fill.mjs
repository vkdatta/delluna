export const name="iframe-fill";
export const id="dl_3414abe8b519e5c76f57";
export const url=new URL("../icons/development/code/iframe/iframe-fill.svg?v=6c55c8f0ea0fda4b98605466d9f9c8ff2cd7dcc9e11d4f37777bf24170d16e86",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
