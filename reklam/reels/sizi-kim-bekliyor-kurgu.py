#!/usr/bin/env python3
"""'Sizi kim bekliyor?' Reels — arka plan görüntü kurgusu (gerçek görüntüler, ücretsiz: ffmpeg).
Senaryo v3 + yönetmen denetimi düzeltmeleri. Kullanım: python3 sizi-kim-bekliyor-kurgu.py <cikti.mp4>"""
import subprocess, sys, os, tempfile
M = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'medya')
W, H, FPS = 1080, 1920, 30
tmp = tempfile.mkdtemp(dir=os.environ.get('TMPDIR'))
def ff(a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def m(p): return os.path.join(M, p)
EASE = lambda n, N: f"(0.5-0.5*cos(PI*{n}/{N}))"          # ease-in-out 0→1
GECE = "eq=contrast=1.08:saturation=1.08,colorbalance=bs=.03:bm=.02:rh=.04:gh=.02"
SICAK = "eq=contrast=1.06:saturation=1.1,colorbalance=rs=.05:bs=-.03:gs=.01:rh=.03:bh=-.05,curves=all='0/0.0 0.04/0.0 1/1',vignette=PI/5"
BORDO = "eq=saturation=.85:contrast=1.05,colorbalance=rh=-.05:gh=-.03:bh=-.02:rm=-.03,curves=all='0/0 0.85/0.78 1/0.92'"
BG = "gblur=sigma=40,eq=brightness=-.18"           # bulanık arka plan
def enc(fc, ins, out, n):
    ff([*ins, '-filter_complex', fc + f",trim=end_frame={n},setpts=PTS-STARTPTS,format=yuv420p[v]", '-map', '[v]', '-an',
        '-r', str(FPS), '-c:v', 'libx264', '-preset', 'fast', '-crf', '14', out])
    return out
parca = []
# S1 0–4: Dünya (kaynak 0–3.6, %90), 1.00→1.06 zoom, soğuk
n = 120
parca.append(enc(f"[0:v]setpts=PTS/0.9,fps={FPS},scale={W*2}:{H*2},scale=w='iw*(1+0.06*n/{n})':h='ih*(1+0.06*n/{n})':eval=frame,"
                 f"crop={W*2}:{H*2},scale={W}:{H},eq=contrast=1.08:saturation=1.05,colorbalance=bs=.04:bm=.02",
                 ['-ss', '0', '-t', '3.7', '-i', m('video/hazir-reels-dunya-havalimani-vito-15sn.mp4')], f'{tmp}/s1.mp4', n))
# S2 4–7: tabela videosu (kaynak 6.3–9.0, %90), kutu 1080x844@656 → yükseklik 1920, pan sol→sağ %70, keskinleştir
n = 90; bw = round(1080 * 1920 / 844); px = round(0.7 * (bw - W))
parca.append(enc(f"[0:v]setpts=PTS/0.9,fps={FPS},crop=1080:844:0:656,scale={bw}:{H},"
                 f"crop={W}:{H}:x='{px}*{EASE('n', n)}':y=0,unsharp=5:5:0.6,{GECE}",
                 ['-ss', '6.3', '-t', '2.9', '-i', m('video/hazir-reels-dunya-havalimani-vito-15sn.mp4')], f'{tmp}/s2.mp4', n))
# S3 7–9.5: tabela fotoğrafı, bulanık arka plan, ön plan 1080x810 @ y300, 1.00→1.06
n = 75
parca.append(enc(f"[0:v]split[a][b];[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},{BG}[bg];"
                 f"[b]scale=2160:1620,scale=w='2160*(1+0.06*n/{n})':h='1620*(1+0.06*n/{n})':eval=frame,crop=2160:1620,scale={W}:810[fg];"
                 f"[bg][fg]overlay=0:300,{GECE}",
                 ['-loop', '1', '-framerate', str(FPS), '-t', '2.6', '-i', m('havalimani/welcome-to-antalya-tabela-gece.jpg')], f'{tmp}/s3.mp4', n))
# S4 9.5–12.5: gerçek Vito (kaynak 1–4), bulanık arka plan, ön plan 1404x790 kırp 1080 @ y650, 1.00→1.05, sıcak
n = 90
parca.append(enc(f"[0:v]fps={FPS},split[a][b];[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},{BG}[bg];"
                 f"[b]scale=1404:790,crop={W}:790:60:0,scale=w='{W}*(1+0.05*n/{n})':h='790*(1+0.05*n/{n})':eval=frame,crop={W}:790[fg];"
                 f"[bg][fg]overlay=0:650,{SICAK}",
                 ['-ss', '1.0', '-t', '3.1', '-i', m('video/vito-otel-onu-aksam-8sn-yatay.mp4')], f'{tmp}/s4.mp4', n))
# S5 12.5–13.5: kapısı açık araç, ön plan 1.1x (1540x757) kırp x330, @ y700, 1.00→1.08
n = 30
parca.append(enc(f"[0:v]split[a][b];[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},{BG}[bg];"
                 f"[b]scale=1540:757,crop={W}:757:330:0,scale=w='{W}*(1+0.08*n/{n})':h='757*(1+0.08*n/{n})':eval=frame,crop={W}:757[fg];"
                 f"[bg][fg]overlay=0:700,{SICAK}",
                 ['-loop', '1', '-framerate', str(FPS), '-t', '1.1', '-i', m('arac/vito-maybach-dag-nehir-yatay.jpg')], f'{tmp}/s5.mp4', n))
# S6 13.5–16: kabin videosu (kaynak 13.0–15.5), 1.14→1.20, sol-alt sabit (filigran dışarıda), bordo
n = 75
parca.append(enc(f"[0:v]fps={FPS},scale=w='{W}*(1.14+0.06*n/{n})':h='{H}*(1.14+0.06*n/{n})':eval=frame,crop={W}:{H}:0:ih-{H},{BORDO}",
                 ['-ss', '13.0', '-t', '2.6', '-i', m('video/hazir-reels-mavi-efekt-vito-ic-17sn.mp4')], f'{tmp}/s6.mp4', n))
# S7 16–19: iç mekân foto, yükseklik 1920, yatay pan merkez 870→2080
n = 90; iw = round(4000 * 1920 / 1844)
parca.append(enc(f"[0:v]scale={iw}:{H},crop={W}:{H}:x='330+1210*{EASE('n', n)}':y=0,{BORDO}",
                 ['-loop', '1', '-framerate', str(FPS), '-t', '3.1', '-i', m('ic-mekan/vito-kirmizi-isik-ekran-su.jpg')], f'{tmp}/s7.mp4', n))
# S8 19–24: kapanış zemini (siyah, hafif altın radyal parıltı katmanda çizilir)
parca.append(enc(f"[0:v]null", ['-f', 'lavfi', '-t', '5.1', '-i', f'color=c=0x0A0A0B:s={W}x{H}:r={FPS}'], f'{tmp}/s8.mp4', 150))
liste = os.path.join(tmp, 'l.txt'); open(liste, 'w').write('\n'.join(f"file '{p}'" for p in parca))
ham = os.path.join(tmp, 'ham.mp4')
ff(['-f', 'concat', '-safe', '0', '-i', liste, '-c', 'copy', ham])
# whip-pan (9.35–9.65 yatay hareket bulanıklığı) + 1 karelik zoom punch (7.0 ve 16.0) + ince gren
punch = "scale=w='iw*if(between(t,7.0,7.034)+between(t,16.0,16.034),1.04,1)':h='ih*if(between(t,7.0,7.034)+between(t,16.0,16.034),1.04,1)':eval=frame,crop=1080:1920"
ff(['-i', ham, '-vf', f"gblur=sigma=45:sigmaV=0.5:enable='between(t,9.35,9.65)',{punch},noise=alls=5:allf=t,format=yuv420p",
    '-r', str(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', sys.argv[1]])
print('Arka plan hazır:', sys.argv[1])
