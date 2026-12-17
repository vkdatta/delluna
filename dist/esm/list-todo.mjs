export const name="list-todo";
export const id="dl_f4a7b1b7c3a34c0ea652";
export const url=new URL("../icons/text-editing/lists/list-todo/list-todo.svg?v=6d8d3ba39c5bf3abaa266117fe902e809f1bce4d91848c0aed19fe2451f41bcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
