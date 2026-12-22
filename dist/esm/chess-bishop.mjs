export const name="chess-bishop";
export const id="dl_993834efbf644071b547";
export const url=new URL("../icons/icons/chess-bishop/chess-bishop.svg?v=dd4a4ef8abe651d737b0d1b8f960475ba9219e9ed5f71051c84890999f265677",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
