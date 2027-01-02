export const name="pages";
export const id="dl_9df35ca184d0afe2e358";
export const url=new URL("../icons/ui/layout-panels/pages/pages.svg?v=9adfe7108fdeddd555aec37456008f5af37246b9d430bec7a39a5d9dfd731083",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
