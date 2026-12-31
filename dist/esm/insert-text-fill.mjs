export const name="insert-text-fill";
export const id="dl_ef7a4664fbabcf7c0a73";
export const url=new URL("../icons/text-editing/headings-fonts/insert-text/insert-text-fill.svg?v=554aab6e034f1c31a2f153607cc58175b6ef0349d9a78a31d6c4a4fccfb18e60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
