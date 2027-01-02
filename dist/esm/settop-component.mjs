export const name="settop-component";
export const id="dl_c4c2ff7254c307bb69c8";
export const url=new URL("../icons/development/code/settop-component/settop-component.svg?v=9b2cdac452adfaf2ad63869f4c531057aa369cde95688215b59c6f3b8e7e153d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
