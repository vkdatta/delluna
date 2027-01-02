export const name="wysiwyg";
export const id="dl_1a9dc2e6746889e76bf3";
export const url=new URL("../icons/development/code/wysiwyg/wysiwyg.svg?v=c85fdc7b8614df9f609223356f00ad524215b5e43c4f5b92a04f62ce33c39d6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
