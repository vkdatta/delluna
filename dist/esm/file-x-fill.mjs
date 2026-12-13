export const name="file-x-fill";
export const id="dl_e66a773ad8de4063beb6";
export const url=new URL("../icons/files-storage/files/file-x/file-x-fill.svg?v=b49a466abb1667c9fd50da67719fb5e34eea4c6770a5c77762be811c43157c85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
