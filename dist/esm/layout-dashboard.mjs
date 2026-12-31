export const name="layout-dashboard";
export const id="dl_49fed57dc73f48a2a7f1";
export const url=new URL("../icons/ui/layout-panels/layout-dashboard/layout-dashboard.svg?v=942966184fa8b4823216dc41bcd95de9bcc68de19d2d6c9afac6dc64c590fca7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
