export const name="tools-phillips-fill";
export const id="dl_4ab91e5941dd10c08705";
export const url=new URL("../icons/tools-energy/hand-tools/tools-phillips/tools-phillips-fill.svg?v=1c4471e04bb97a6a43e59e4e5e4b7782fb01d48febe1b35c9218931e22526575",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
