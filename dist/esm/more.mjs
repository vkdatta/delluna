export const name="more";
export const id="dl_fd9750d740b5c8e468ca";
export const url=new URL("../icons/ui/menus-navigation/more/more.svg?v=1a5cfcbd46e9697a593194a5e1ac397390194c77a0dcb1db8babe4fc6933254e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
