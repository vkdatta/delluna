export const name="light-mode";
export const id="dl_69238a600e31f47e75cf";
export const url=new URL("../icons/ui/display-theme/light-mode/light-mode.svg?v=c40ff0865885cddb624611b6b26667eecf257161cc049ca0c5eb6ae490e797ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
