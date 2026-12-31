export const name="list-star-thin";
export const id="dl_67098f8862fc40b8ba53";
export const url=new URL("../icons/text-editing/lists/list-star/list-star-thin.svg?v=7202af58372f4df9a731cff3793e63263395f0faa2a467610da1c62bd8b0a66e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
