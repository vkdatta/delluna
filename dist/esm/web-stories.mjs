export const name="web-stories";
export const id="dl_081ba0fe1dd6690b8b61";
export const url=new URL("../icons/ui/windows-tabs/web-stories/web-stories.svg?v=72c58b1301fb1d9cb262bd3362065424a7acff1055fb046d309ac66e0c9d65e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
