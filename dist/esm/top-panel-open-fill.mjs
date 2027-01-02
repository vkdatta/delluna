export const name="top-panel-open-fill";
export const id="dl_5b64e2b79760106aadd5";
export const url=new URL("../icons/ui/layout-panels/top-panel-open/top-panel-open-fill.svg?v=ee810ecf13bba77b8b177c559663fb721c326580f6fd5557d1c17edc8e3c41bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
