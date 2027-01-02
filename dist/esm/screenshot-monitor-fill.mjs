export const name="screenshot-monitor-fill";
export const id="dl_7c450a9ef57a0e59215c";
export const url=new URL("../icons/mobile/screen-display/screenshot-monitor/screenshot-monitor-fill.svg?v=b4df334052ba5ddafcc2acb4b04ed9a74436f9c7082e114315f923ebf79c691b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
