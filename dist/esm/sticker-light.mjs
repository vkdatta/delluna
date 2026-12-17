export const name="sticker-light";
export const id="dl_f5c349d74d7f21e0ff8f";
export const url=new URL("../icons/drawing-design/drawing-tools/sticker/sticker-light.svg?v=53d9f1d934d12d6f704f29b8db244a73da0f9c723a90e001578ae17bae6bd42c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
