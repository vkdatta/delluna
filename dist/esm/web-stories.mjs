export const name="web-stories";
export const id="dl_081ba0fe1dd6690b8b61";
export const url=new URL("../icons/ui/windows-tabs/web-stories/web-stories.svg?v=aa7ca05728a80bc3715ac155dbe260a1558adb76894a8232ff0fbd1289b0c2f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
