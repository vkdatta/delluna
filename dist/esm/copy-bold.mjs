export const name="copy-bold";
export const id="dl_3166dabb25414b8c805c";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/copy/copy-bold.svg?v=49cea6e114faa7985f51e76191c42af4cb65daba18e02b08045d9e73c770d1de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
