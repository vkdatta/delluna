export const name="topic-fill";
export const id="dl_e1c1d34c6fed9d2ad0f8";
export const url=new URL("../icons/text-editing/headings-fonts/topic/topic-fill.svg?v=9d1d10b8d01e29e43b690bdb41d329ee927fb81a716a08d85f1d28a8f4115264",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
