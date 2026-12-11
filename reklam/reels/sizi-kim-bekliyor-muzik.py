#!/usr/bin/env python3
"""'Sizi kim bekliyor?' Reels'i için orijinal müzik (120 BPM, Re minör → Re majör, 24 sn).
Kullanım: python3 reklam/reels/sizi-kim-bekliyor-muzik.py <cikti.wav>"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'motor'))
from muzik import Beste
b = Beste(bpm=120)  # 1 vuruş = 0,5 sn; 1 ölçü = 4 vuruş = 2 sn
PAD, PIA, STR, TRE, KOR, TIM, TAI, BRA, GLO, CEL, DAVUL = range(11)
DAVUL = 9; GLO, CEL = 10, 11
P = {PAD: 89, PIA: 0, STR: 48, TRE: 44, KOR: 52, TIM: 47, TAI: 116, BRA: 61, GLO: 9, CEL: 8}
def n(k, v, s, p, h): b.nota(k, P.get(k, 0), v, s, p, h)
def ak(k, v, s, ps, h):
    for p in ps: n(k, v, s, p, h)
# ölçü başı vuruşu: m -> (m-1)*4
akorlar = {1: [50, 53, 57, 64], 3: [50, 53, 57, 62], 4: [46, 50, 53, 58], 5: [41, 53, 57, 60], 6: [48, 52, 55, 60],
           7: [43, 55, 58, 62], 8: [46, 53, 58, 62], 9: [43, 53, 58, 62, 65], 11: [38, 50, 54, 57, 62]}
# PAD zemin
for m, ch in akorlar.items(): ak(PAD, (m - 1) * 4, 4, [c for c in ch if c > 45], 55)
ak(PAD, 4, 2, [50, 55, 58], 55); ak(PAD, 6, 1.7, [50, 52, 55], 55)       # ölçü 2 (3,85'te susar)
ak(PAD, 36, 2, [50, 52, 55], 55); ak(PAD, 38, 2, [49, 52, 57], 58)       # ölçü 10
ak(PAD, 44, 2, [55, 59, 62, 66], 50); ak(PAD, 46, 2, [54, 57, 62], 50)   # ölçü 12
# PİYANO 8'lik arpej (giriş + drop; melodi başlayınca seyrelir)
arp = {1: [62, 69, 76, 77], 2: [58, 62, 67, 70], 3: [62, 65, 69, 74], 4: [58, 62, 65, 70], 5: [60, 65, 69, 72]}
for m, ps in arp.items():
    for i in range(8):
        v = (m - 1) * 4 + i * .5
        if v >= 7.7: break
        n(PIA, v, .5, ps[i % 4], 50 if m < 3 else 58)
# ana melodi (piyano), yaylılar bir oktav alttan
mel = [(19, .5, 72), (20, 2, 76), (22, 1, 74), (23, 1, 72), (24, 2, 74), (26, 1, 70), (27, 1, 72), (28, 2, 74), (30, 2, 77)]
for v, s, p in mel: n(PIA, v, s, p, 82); n(STR, v, s, p - 12, 70)
# ölçü 9: incelen piyano
for i, p in enumerate([67, 70, 74, 77, 74, 70, 67, 62]): n(PIA, 32 + i * .5, .5, p, 45)
# çözülüş: yavaş arpej ve son nota
for i, p in enumerate([74, 78, 81]): n(PIA, 40 + i, 2.5 - i * .5, p, 60)
n(PIA, 44, 4, 74, 62); n(PIA, 44, 4, 62, 45)
# YAYLILAR uzun akorlar
ak(STR, 4, 3.7, [46, 50, 55], 50)
for m in range(3, 10):
    ch = akorlar[m]; ak(STR, (m - 1) * 4, 4, [ch[0] + 12 if ch[0] < 45 else ch[0], ch[1]], 62)
for i in range(8): n(STR, 8 + i * .5, .3, 38, 72)                        # ölçü 3: 8'lik staccato D
ak(STR, 36, 2, [45, 50, 55], 60); ak(STR, 38, 2, [45, 49, 57], 78)
ak(STR, 40, 8, [38, 50, 54, 57, 62], 70)
# TREMOLO + KORO crescendo (ölçü 2)
ak(TRE, 4, 3.7, [50, 55, 58, 62], 70); ak(KOR, 4, 3.7, [55, 58, 62], 70)
b.ses(TRE, 4, 40); b.ses(KOR, 4, 30)
for i in range(1, 8): b.ses(TRE, 4 + i * .5, 40 + i * 12); b.ses(KOR, 4 + i * .5, 30 + i * 13)
b.ses(KOR, 39, 70); ak(KOR, 40, 8, [57, 62, 66], 62)
# TİMPANİ
for v, p, h in [(8, 38, 110), (10, 38, 70), (14, 38, 90), (21, 41, 65), (25, 43, 85), (38, 33, 115)]: n(TIM, v, 1.5, p, h)
# TAIKO (yumuşak)
for m in range(3, 10):
    v0 = (m - 1) * 4
    for k in range(8):
        on = k * .5; ana = k in (0, 4)
        if m == 9 and k != 0: continue
        if m == 8 and not ana: continue
        n(TAI, v0 + on, .5, 48 if ana else 45, 78 if ana else 45)
# BRASS: sadece iki vurgu, kısık
n(BRA, 8, .5, 50, 60); n(BRA, 38, .6, 45, 60)
# davul: impact gövdesi
n(DAVUL, 8, .5, 36, 120); n(DAVUL, 38, .5, 36, 127); b.programlar[DAVUL] = 0
# GLOCKENSPIEL tink + CELESTA
for v, p in [(32, 86), (33, 89), (34, 93)]: n(GLO, v, 1, p, 95)
for i, p in enumerate([74, 77, 81, 84, 86, 89, 93]): n(CEL, 26.7 + i * .11, .5, p, 70)
for i, p in enumerate([74, 78, 81, 86]): n(CEL, 40 + i * .25, 1.5, p, 85)
# efektler
b.efekt('hava', 0, 2.2, .5); b.efekt('riser', 3.85, 1.45, .9); b.efekt('terszil', 3.0, .85, .8)
b.efekt('sub', 4.0, 1.0, 1.0); b.efekt('crash', 4.0, 2.0, .8); b.efekt('impact', 4.0, 1.5, .7)
b.efekt('crash', 7.0, 1.5, .35); b.efekt('whoosh', 9.35, .3, .8); b.efekt('shimmer', 13.35, .4, .7)
b.efekt('terszil', 18.0, .95, .9); b.efekt('sub', 19.0, 1.0, 1.2); b.efekt('crash', 19.0, 2.5, .9); b.efekt('impact', 19.0, 1.8, .85)
b.efekt('parilti', 20.0, 1.5, .6)
b.sustur(3.85, 4.0)
b.yaz(sys.argv[1] if len(sys.argv) > 1 else 'muzik.wav', 24.0, sonda_solma=1.0, son_kazanc=0.5)
print('Müzik hazır')
