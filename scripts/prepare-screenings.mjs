import {readFileSync,mkdirSync,existsSync} from "node:fs";
import {spawnSync} from "node:child_process";
for(const w of JSON.parse(readFileSync("src/lib/published.json","utf8"))){
 if(w.short||!w.video)continue;
 const dir="public/cinema/"+w.id;
 mkdirSync(dir,{recursive:true});
 const file=dir+"/index.m3u8";
 if(existsSync(file)&&readFileSync(file,"utf8").includes("#EXT-X-ENDLIST"))continue;
 const res=spawnSync(process.env.FFMPEG_PATH||"ffmpeg",["-nostdin","-loglevel","error","-y","-i",w.media,"-vf","scale=-2:480,fps=24","-threads","4","-c:v","libx264","-preset","veryfast","-crf","24","-g","120","-keyint_min","120","-sc_threshold","0","-c:a","aac","-b:a","112k","-f","hls","-hls_time","5","-hls_playlist_type","vod","-hls_flags","independent_segments",file],{stdio:"inherit",windowsHide:true});
 if(res.status!==0)throw res.error||Error("FFmpeg failed: "+w.id)
}