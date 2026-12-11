#!/usr/bin/env python3
"""Orijinal müzik motoru (ücretsiz): MIDI (mido) -> FluidSynth + FluidR3_GM -> pedalboard efektleri + sentez efektler.
Kullanım (Python'dan):  from muzik import Beste; b=Beste(bpm=90); b.nota(kanal,program,vurus,sure,perde,hiz); b.efekt('riser',t,sure); b.yaz('cikti.wav', toplam_sn)
"""
import mido, numpy as np, subprocess, os, tempfile, soundfile as sf
from pedalboard import Pedalboard, Reverb, Compressor, HighpassFilter, LowpassFilter, Gain, Limiter
SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; SR = 44100
def _filt(x, lp=None, hp=None):
    fx = ([HighpassFilter(hp)] if hp else []) + ([LowpassFilter(lp)] if lp else [])
    y = x.astype(np.float32)[None, :]
    for _ in range(2): y = Pedalboard(fx)(y, SR)   # 2 kez = daha dik eğim
    return y[0]
class Beste:
    def __init__(self, bpm=90): self.bpm = bpm; self.notalar = []; self.programlar = {}; self.efektler = []; self.cc = []
    def sn(self, vurus): return vurus * 60.0 / self.bpm
    def nota(self, kanal, program, vurus, sure, perde, hiz=90):
        self.programlar[kanal] = program; self.notalar.append((kanal, vurus, sure, perde, hiz))
    def akor(self, kanal, program, vurus, sure, perdeler, hiz=80):
        for p in perdeler: self.nota(kanal, program, vurus, sure, p, hiz)
    def ses(self, kanal, vurus, deger): self.cc.append((kanal, vurus, 7, deger))  # kanal ses seviyesi otomasyonu
    def efekt(self, tur, t, sure=1.0, guc=1.0): self.efektler.append((tur, t, sure, guc))
    def sustur(self, t0, t1): self.sessizler = getattr(self, 'sessizler', []) + [(t0, t1)]
    def _midi(self, yol):
        mf = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mf.tracks.append(tr)
        tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(self.bpm)))
        ev = []
        for k, p in self.programlar.items(): ev.append((0, 0, mido.Message('program_change', channel=k, program=p)))
        for k, v, s, p, h in self.notalar:
            ev.append((int(v * 480), 2, mido.Message('note_on', channel=k, note=p, velocity=h)))
            ev.append((int((v + s) * 480), 1, mido.Message('note_off', channel=k, note=p, velocity=0)))
        for k, v, c, d in self.cc: ev.append((int(v * 480), 0, mido.Message('control_change', channel=k, control=c, value=d)))
        ev.sort(key=lambda e: (e[0], e[1])); t0 = 0
        for t, _, m in ev: tr.append(m.copy(time=t - t0)); t0 = t
        mf.save(yol)
    def _sfx(self, n):
        out = np.zeros((n, 2)); rng = np.random.default_rng(7)
        for tur, t, sure, g in self.efektler:
            i0 = int(t * SR); m = int(sure * SR); tt = np.arange(m) / SR
            if tur == 'riser':      # yükselen filtreli gürültü + yükselen ton, t anında BİTER
                i0 = int((t - sure) * SR); nz = rng.standard_normal(m); env = (tt / sure) ** 2.2
                f = 200 + 5000 * (tt / sure) ** 2; ph = 2 * np.pi * np.cumsum(f) / SR
                x = (_filt(nz, lp=6000, hp=200) * .3 + np.sin(ph) * .2) * env
            elif tur == 'whoosh':   # geçiş süpürmesi
                nz = rng.standard_normal(m); env = np.sin(np.pi * tt / sure) ** 2
                x = _filt(nz, lp=2500, hp=300) * env * 1.6
            elif tur == 'impact':   # derin vuruş + kuyruk
                f = 55 * np.exp(-tt * 3) + 35; ph = 2 * np.pi * np.cumsum(f) / SR
                x = np.sin(ph) * np.exp(-tt * 2.2) * 1.1 + rng.standard_normal(m) * np.exp(-tt * 25) * .5
            elif tur == 'parilti':  # altın ışıltı (çan sesleri)
                x = sum(np.sin(2 * np.pi * fr * tt) * np.exp(-tt * (3 + k)) * .2 for k, fr in enumerate([2093, 2637, 3136, 4186]))
            elif tur == 'crash':    # sentez zil: yüksek geçiren gürültü, üstel sönüm
                x = _filt(rng.standard_normal(m), hp=3500, lp=12000) * np.exp(-tt * 4.0) * .35
            elif tur == 'terszil':  # ters çevrilmiş zil: t anında başlar, t+sure'de en yüksek noktada biter
                x = (_filt(rng.standard_normal(m), hp=3000, lp=11000) * np.exp(-tt * 3.5) * .35)[::-1]
            elif tur == 'hava':     # uzay havası: yumuşak filtreli gürültü
                x = _filt(rng.standard_normal(m), lp=900, hp=120) * .35
                x *= np.minimum(1, np.minimum(tt / .6, (sure - tt) / .6))
            elif tur == 'sub':      # 40 Hz alt bas vuruşu
                x = np.sin(2 * np.pi * 40 * tt) * np.exp(-tt / .8 * 3) * 1.2
            elif tur == 'shimmer':  # parlak süpürme
                x = _filt(rng.standard_normal(m), hp=5000, lp=14000) * np.sin(np.pi * tt / sure) ** 2 * .3
            else: continue
            i0 = max(0, i0); x = x[: max(0, n - i0)] * g
            out[i0:i0 + len(x), 0] += x; out[i0:i0 + len(x), 1] += x
        return out
    def yaz(self, yol, toplam, sonda_solma=1.5, son_kazanc=0.0):
        d = tempfile.mkdtemp(dir=os.environ.get('TMPDIR')); mid = os.path.join(d, 'm.mid'); wav = os.path.join(d, 'm.wav')
        self._midi(mid)
        subprocess.run(['fluidsynth', '-ni', '-g', '0.8', '-r', str(SR), '-F', wav, SF2, mid], check=True, capture_output=True)
        a, sr = sf.read(wav); n = int(toplam * SR)
        a = np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]
        a = Pedalboard([HighpassFilter(35), Reverb(room_size=.75, wet_level=.22, dry_level=.85, width=1.0),
                        Compressor(threshold_db=-18, ratio=2.5, attack_ms=15, release_ms=200)])(a.T.astype(np.float32), SR).T
        s = Pedalboard([Reverb(room_size=.6, wet_level=.3, dry_level=.8)])(self._sfx(n).T.astype(np.float32), SR).T
        m = a + s * .8
        k = int(sonda_solma * SR); m[-k:] *= np.linspace(1, son_kazanc, k)[:, None]
        for t0, t1 in getattr(self, 'sessizler', []):   # bilinçli sessizlik (nefes), kısa yumuşak kenarlarla
            a0, a1, r = int(t0 * SR), int(t1 * SR), int(.012 * SR)
            m[a0 - r:a0] *= np.linspace(1, 0, r)[:, None]; m[a0:a1] = 0
        m = Pedalboard([Limiter(threshold_db=-1.0)])(m.T.astype(np.float32), SR).T
        pk = np.abs(m).max(); m = m / pk * 0.89 if pk > 0 else m
        sf.write(yol, m, SR); return yol
