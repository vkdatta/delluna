export const name="arrow-up-a-z";
export const id="dl_7d41c6f6c1f74dbfa5cf";
export const url=new URL("../icons/arrows/straight/arrow-up-a-z/arrow-up-a-z.svg?v=b110f4b2925490764a87a0a46f0abc86adea58c17cc41d04e0ebe5cdab69f5aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
