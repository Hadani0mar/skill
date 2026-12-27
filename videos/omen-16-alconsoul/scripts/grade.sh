V=/root/.claude/uploads/8ba5dec2-0695-534c-b018-83abae747318/eb156b66-1000314240.mp4
Z=$(python3 -c "
c=[0,5.3,6.567,8.767,9.9,11.6,16.233,19.467,22.1,23.867,24.9,26.867,28.533,31.767,32.8]
z='1.03'
for i,(a,b) in enumerate(zip(c,c[1:])): z+=f'+between(t,{a},{b}-0.001)*(0.10*exp(-6*(t-{a}))+0.022*(t-{a}))'
for h in (.76,2.18,3.35,31.48,32.1): z+=f'+gte(t,{h})*0.09*exp(-8*max(0,t-{h}))'
print(z)")
K=$(python3 -c "print('+'.join(f'gte(t,{h})*exp(-9*max(0,t-{h}))' for h in (.76,2.18,3.35,31.48,32.1)))")
ffmpeg -v error -y -i $V -filter_complex "[0:v]trim=0:32.7,setpts=PTS-STARTPTS,fps=30,scale=1080:1920:flags=lanczos,unsharp=5:5:0.8,eq=contrast=1.2:brightness=-0.085:saturation=1.2,colorbalance=rs=0.04:bs=0.07:rh=0.03:bh=-0.03,vignette=PI/4.2,scale=w='2*trunc(1080*($Z)/2)':h='2*trunc(1920*($Z)/2)':eval=frame:flags=bilinear,crop=1080:1920:x='(iw-1080)/2+16*($K)*sin(t*95)':y='(ih-1920)/2+22*($K)*cos(t*80)',setsar=1,tpad=stop_mode=clone:stop_duration=4,format=yuv420p[v];[0:a]loudnorm=I=-14:TP=-1.5:LRA=11,atrim=0:32.85,afade=t=out:st=32.73:d=0.12,apad=pad_dur=4,aresample=48000[a]" -map '[v]' -map '[a]' -t 36.6 -c:v libx264 -crf 14 -preset veryfast -c:a aac -b:a 192k projects/omen/footage.mp4
