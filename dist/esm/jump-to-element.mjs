export const name="jump-to-element";
export const id="dl_def42c0cc1d0ff554306";
export const url=new URL("../icons/ui/cursors-pointers/jump-to-element/jump-to-element.svg?v=61f4f32d227d16ca89fb9ec0a1b164869fbe7925dc99f47639e10caccc2814a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
