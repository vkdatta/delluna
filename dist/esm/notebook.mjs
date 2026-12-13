export const name="notebook";
export const id="dl_93b708f769ca4fa0adac";
export const url=new URL("../icons/files-storage/documents-notes/notebook/notebook.svg?v=1f0f40e928d3cfeee9db7a06b307ff89ada56e97c5e3ce87e6140a4496aaab94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
