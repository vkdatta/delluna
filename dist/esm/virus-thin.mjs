export const name="virus-thin";
export const id="dl_49fc1f7405a9bfe67bdc";
export const url=new URL("../icons/files-storage/files/assets/virus/virus-thin.svg?v=b158862d1e6e0fdb0db1002cc0539e3da6a0802b5857fb39fc8ed9e2d30e29e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
