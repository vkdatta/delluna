export const name="upload-thin";
export const id="dl_7d7e78e7a12b9979f37a";
export const url=new URL("../icons/files-storage/files/icons-svg/upload/upload-thin.svg?v=bec180cae692dd0a739a4cd5f9df1d0325e26443997912da50ea74fd892a6dfd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
