export const name="chess-rook-thin";
export const id="dl_01fbd9dcf56a4c438d1a";
export const url=new URL("../icons/icons/chess-rook/chess-rook-thin.svg?v=ecdfdc71a94797410c9062230d8cc1479194bf04b8e3e6a3a6102a6dd9c99076",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
