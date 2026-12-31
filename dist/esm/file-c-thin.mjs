export const name="file-c-thin";
export const id="dl_bb92bc4e98ae4b2d94fb";
export const url=new URL("../icons/files-storage/files/file-c/file-c-thin.svg?v=94e0bdd73d9cc8feb51b50223d9e0a958adf0ef43c7dae3fda6847c97ac4caac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
