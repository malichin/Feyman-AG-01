"""Registra le frasi dei film con Piper.
Uso: python3 registra.py CARTELLA_VOCE MODELLO.onnx frasi.json"""
import json, wave, subprocess, os, re, sys
from piper import PiperVoice
from piper.config import SynthesisConfig
V = PiperVoice.load(sys.argv[2])
cfg = SynthesisConfig(length_scale=1.08, noise_scale=0.6, noise_w_scale=0.8)
out, lines = sys.argv[1], sys.argv[3]; os.makedirs(out, exist_ok=True)
def spoken(t):
    t = t.replace('Prof. Goccia', 'professoressa Goccia').replace('Ohaus', 'Oàus')
    t = t.replace('152,3', 'centocinquantadue virgola tre').replace('0,3', 'zero virgola tre').replace('cm³', 'centimetri cubi')
    t = t.replace('’', "'").replace('…', '...')
    return t
for L in json.load(open(lines)):
    mp3 = f"{out}/{L['k']}.mp3"
    if os.path.exists(mp3): continue
    with wave.open('tmp.wav', 'wb') as w: V.synthesize_wav(spoken(L['t']), w, syn_config=cfg)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'tmp.wav', '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', '-ac', '1', '-b:a', '48k', mp3], check=True)
print(len(os.listdir(out)), 'file')
