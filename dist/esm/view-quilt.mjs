export const name="view-quilt";
export const id="dl_017683247579403d7fce";
export const url=new URL("../icons/ui/layout-panels/view-quilt/view-quilt.svg?v=b7e9da57716437d4d42e7dd64785c5d2a5a6e877fc1dab863f3b34592bae7208",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
