export const name="auto_stories";
export const id="dl_c1146904f46bc9a23d39";
export const url=new URL("../icons/education-work/books-reading/auto_stories/auto_stories.svg?v=825b064475d8b921a3950b674ceb306bfcec3a01650466ba974a343bcc8fe2b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
