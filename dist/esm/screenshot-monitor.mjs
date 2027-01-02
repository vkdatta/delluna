export const name="screenshot-monitor";
export const id="dl_843ed8a01612f7a0ee7b";
export const url=new URL("../icons/mobile/screen-display/screenshot-monitor/screenshot-monitor.svg?v=39ff2fffe46fd6716f49012f00ab72a22b7b14f8f8c40db52dd4e7c98c0c71c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
