#!/usr/bin/env python3
"""Gerçek görüntülerden dikey (1080x1920) arka plan videosu kurgular (ücretsiz: ffmpeg).
Kullanım: python3 kurgu.py plan.json cikti.mp4
plan.json: {"fps":30, "parcalar":[{"kaynak":"medya/...mp4|jpg", "ss":0, "sure":2.0, "hiz":1.0,
   "kadraj":"kirp|bulanik|zoom", "x":0.5 (kırpma merkezi 0-1), "zoom":[1.0,1.15] (baş-son ölçek),
   "pan":[0.4,0.6] (x merkezi baş-son), "renk":"sicak|soguk|yok", "gecis":"kesme|flas|karar|isik", "gecis_sure":0.3}]}
Medya yolları reklam/ klasörüne göredir."""
import json, subprocess, sys, os, tempfile
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1080, 1920
def ff(a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
plan = json.load(open(sys.argv[1])); out = sys.argv[2]; fps = plan.get('fps', 30)
tmp = tempfile.mkdtemp(dir=os.environ.get('TMPDIR'))
RENK = {'sicak': 'eq=contrast=1.08:saturation=1.12,colorbalance=rs=.04:bs=-.04:rh=.03:bh=-.03',
        'soguk': 'eq=contrast=1.06:saturation=1.05,colorbalance=bs=.04:rs=-.02',
        'koyu': 'eq=contrast=1.12:brightness=-.03:saturation=1.1', 'yok': 'null'}
parcalar = []
for i, p in enumerate(plan['parcalar']):
    src = os.path.join(KOK, p['kaynak']); sure = p['sure']; hiz = p.get('hiz', 1.0)
    n = max(1, round(sure * fps)); z0, z1 = p.get('zoom', [1.0, 1.0]); x0, x1 = p.get('pan', [p.get('x', .5)] * 2)
    foto = src.lower().endswith(('.jpg', '.jpeg', '.png'))
    giris = (['-loop', '1', '-framerate', str(fps), '-t', str(sure), '-i', src] if foto else
             ['-ss', str(p.get('ss', 0)), '-t', str(sure * hiz + .5), '-i', src])
    on = f"setpts=PTS/{hiz}," if not foto and hiz != 1 else ''
    # her karede ölçek ve yatay merkez doğrusal değişir (zoom+pan); büyük ara boyutla pürüzsüz
    zexpr = f"({z0}+({z1}-{z0})*n/{n})"; xexpr = f"({x0}+({x1}-{x0})*n/{n})"
    if p.get('kadraj', 'kirp') == 'bulanik':
        v = (f"[0:v]{on}fps={fps},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=30:2,eq=brightness=-.12[bg];"
             f"[0:v]{on}fps={fps},scale={W}:-2[fg];[bg][fg]overlay=0:(H-h)/2,"
             f"scale=w='iw*{zexpr}':h='ih*{zexpr}':eval=frame,crop={W}:{H}:(iw-{W})/2:(ih-{H})/2")
    else:
        v = (f"[0:v]{on}fps={fps},scale={W*2}:{H*2}:force_original_aspect_ratio=increase,"
             f"scale=w='iw*{zexpr}':h='ih*{zexpr}':eval=frame,"
             f"crop={W*2}:{H*2}:x='max(0,min(iw-{W*2},iw*{xexpr}-{W}))':y='(ih-{H*2})/2',scale={W}:{H}")
    v += f",{RENK[p.get('renk','yok')]},setsar=1,format=yuv420p,trim=end_frame={n},setpts=PTS-STARTPTS[v]"
    o = os.path.join(tmp, f'p{i:02d}.mp4')
    ff([*giris, '-filter_complex', v, '-map', '[v]', '-an', '-r', str(fps), '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', o])
    parcalar.append((o, sure, p.get('gecis', 'kesme'), p.get('gecis_sure', .3)))
# birleştirme: kesme = düz ek; flas/karar/isik = xfade (sürede örtüşme yok: geçiş bir önceki parçanın sonuna biner)
inputs = []; fc = []; last = '[0:v]'; t = parcalar[0][1]
for o, *_ in parcalar: inputs += ['-i', o]
for j in range(1, len(parcalar)):
    o, sure, gecis, gs = parcalar[j]
    tip = {'kesme': None, 'flas': 'fadewhite', 'karar': 'fadeblack', 'isik': 'fadewhite', 'kayma': 'slideup', 'zoom': 'zoomin', 'dissolve': 'dissolve'}.get(gecis)
    if tip is None:
        fc.append(f"{last}[{j}:v]concat=n=2:v=1:a=0,settb=AVTB,fps={fps}[c{j}]")
    else:
        fc.append(f"{last}settb=AVTB,fps={fps}[a{j}];[{j}:v]settb=AVTB,fps={fps}[b{j}];[a{j}][b{j}]xfade=transition={tip}:duration={gs}:offset={t-gs:.3f}[c{j}]"); t -= gs
    last = f'[c{j}]'; t += sure
ff([*inputs, '-filter_complex', ';'.join(fc) if fc else '[0:v]null[c0]', '-map', last if fc else '[c0]',
    '-r', str(fps), '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', out])
print(f'Hazır: {out} ({t:.2f} sn)')
