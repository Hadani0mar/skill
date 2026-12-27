set -e
S=/tmp/claude-0/s/001038199948/scratchpad; cd $S/cs; D=/home/user/hadani0mar/skill/videos/omen-16-alconsoul
ffmpeg -v error -y -i projects/omen/footage.mp4 -framerate 30 -i $S/v2/fr/%05d.png -i $S/v2/beat.wav -filter_complex "[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]" -map '[v]' -map 0:a -c:v libx264 -preset medium -crf 17 -r 30 -frames:v 1098 -t 36.6 -c:a copy $S/v2/comp.mp4
.tools/venv-effects/bin/python pipeline/sounds.py $S/v2/comp.mp4 $S/v2/mix.mp4 $S/v2/plan.json
# beat under the voice, ducked by it, full level on the end card
ffmpeg -v error -y -i $S/v2/mix.mp4 -i $S/v2/beat.wav -filter_complex "[0:a]aformat=channel_layouts=stereo:sample_rates=48000,asplit[a][k];[1:a]aformat=channel_layouts=stereo:sample_rates=48000,volume='if(gt(t,32.9),0.62,0.40)':eval=frame[b];[b][k]sidechaincompress=threshold=0.05:ratio=5:attack=8:release=160[d];[a][d]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[o]" -map 0:v -map '[o]' -c:v copy -c:a aac -b:a 192k -t 36.6 -movflags +faststart $D/omen-16-alconsoul-v2.mp4
ffmpeg -hide_banner -i $D/omen-16-alconsoul-v2.mp4 -af loudnorm=print_format=summary -vn -f null - 2>&1 | grep -E 'Duration|Video|Input (I|T)'
ffmpeg -v error -y -i $D/omen-16-alconsoul-v2.mp4 -vf "fps=1.4,scale=196:-1,tile=13x4:padding=3" -frames:v 1 $S/v2/final2.png
