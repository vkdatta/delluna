export const name="topic";
export const id="dl_673b14aadeb1c79867e8";
export const url=new URL("../icons/text-editing/headings-fonts/topic/topic.svg?v=5b93f2e9fe2253afb5ba1466d2892558cc33746441448346572471a9e8acbe1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
