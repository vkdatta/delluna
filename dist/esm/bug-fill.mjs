export const name="bug-fill";
export const id="dl_330797ef80ad4c6dbbae";
export const url=new URL("../icons/bug-folder-icons/bug/bug-fill.svg?v=d6d8e2e355b175e3e0aa0daf5b1a85e2b91d22f9e05e4a7c21da41d8ff08bda0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
