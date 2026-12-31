export const name="build-fill";
export const id="dl_1dad0f0020896fbf0f74";
export const url=new URL("../icons/tools-energy/hand-tools/build/build-fill.svg?v=86a9595a43281944c46a449acc545455fd2ddcd2ee4096125635db492d7cf14e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
