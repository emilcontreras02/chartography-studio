"""Key every on-screen reveal to the moment its words are spoken. Writes rm/src/cues.json (scene-local seconds)."""
import json, os, re
P = os.path.dirname(os.path.abspath(__file__))
T = {s['id']: s for s in json.load(open(os.path.join(P, 'timing.json')))}

CUES = {
 'hook': {'date': 'nineteen', 'drummer': 'drummer', 'stereo': 'car stereo', 'coinbox': 'coin box', 'amp': 'small amplifier', 'yen': 'put in',
          'sing': 'sing along', 'today': 'we call', 'world': 'conquered', 'never': 'never patented', 'profited': 'directly', 'meanwhile': 'meanwhile',
          'teacher': 'music teacher', 'ownmachine': 'his own', 'patent': 'got the', 'did': 'so did', 'answer': 'answer', 'hear': "you'll hear"},
 'intro': {'name': 'sound chronicles', 'tag': 'behind'},
 'word': {'first': 'first', 'japanese': 'japanese', 'kara': 'remains', 'empty': 'empty', 'oke': 'and oak', 'orch': 'orchestra',
          'emptyorch': 'empty orchestra', 'band': 'the band', 'missing': 'missing', 'you': 'singer is you'},
 'negishi': {'tokyo': 'our story', 'name': 'man named', 'company': 'electronics', 'eight': 'eight track', 'colleague': 'colleague',
             'criticized': 'criticis', 'asked': 'asked his', 'three': 'three days', 'cake': 'piece of', 'sparko': 'sparko', 'coin': 'coin operated',
             'distributor': 'distributor', 'coffin': 'coffin', 'never': 'never patented', 'closed': 'closed'},
 'inoue': {'meet': 'now meet', 'name': 'father', 'born': 'born', 'drums': 'drums', 'hit': 'hit them', 'read': 'read music', 'bars': 'bars',
           'businessmen': 'business', 'then': 'then in', 'steel': 'steel', 'trip': 'company trip', 'couldnt': "couldn't", 'tape': 'on tape', 'charm': 'charm'},
 'juke': {'idea': 'idea', 'machine': 'a machine', 'star': 'star', 'friend': 'friend', 'stereo': 'eight track', 'coinbox': 'coin box', 'amp': 'amplifier',
          'mic': 'microphone', 'name': 'he called', 'eleven': 'eleven', 'rented': 'rented', 'yen': 'hundred', 'hit': 'machines were', 'trend': 'trend'},
 'nopatent': {'twist': 'twist', 'never': 'never patented', 'brother': 'brother', 'nothing': "didn't think", 'inventor': 'inventor', 'combined': 'combined',
              'honors': 'honors', 'time': 'time magazine', 'influential': 'influential', 'harvard': 'harvard', 'ig': 'won the', 'reason': 'official'},
 'rosario': {'fly': 'fly', 'meet': 'meet roberto', 'trebel': 'president', 'school': 'singing school', 'year': 'nineteen', 'aid': 'teaching aid',
             'students': 'students', 'combo': 'first called', 'later': 'later', 'unlike': 'unlike', 'patented': 'patented it', 'wipo': 'according',
             'y83': 'eighty three', 'y86': 'eighty six', 'prolific': 'prolific'},
 'court': {'defended': 'defended', 'y99': 'nineteen', 'sued': 'sued', 'defense': 'their', 'japanese': 'japanese invented', 'time': 'time magazine',
           'ruled': 'court ruled', 'favor': 'favor', 'appeals': 'appeals', 'died': 'died', 'credited': 'widely'},
 'truth': {'q': 'is it true', 'dates': 'line up', 'negishi': 'sparko', 'inoue': 'eight', 'rosario': 'rosario', 'first': 'so the first',
           'others': 'other japanese', 'held': 'held', 'fair': 'fair', 'didnt': "didn't build", 'owned': 'owned', 'parent': 'more than'},
 'listen': {'promised': 'promised', 'trick': 'trick', 'keys': 'keys', 'amateur': 'amateur', 'own': 'our own', 'easy': 'easy key',
            'nofamous': 'no famous', 'empty': 'empty', 'hairbrush': 'hair', 'hum': 'hum along'},
 'outro': {'coin': 'coin box', 'stereo': 'car', 'school': 'singing school', 'patent': 'one patent', 'crown': 'crown', 'built': 'built it',
           'patented': 'patented it', 'comments': 'comments', 'sub': 'subscribe', 'next': 'next time', 'album': 'album', 'onecopy': 'one copy',
           'oneperson': 'one person', 'mj': 'this is m', 'end': 'see you'},
}

def norm(w): return re.sub(r"[^a-z']", '', w.lower())
out, bad = {}, []
for sid, cs in CUES.items():
    words = [[norm(w), t] for w, t in T[sid]['words']]
    out[sid] = {}
    last = 0
    for k, ph in cs.items():
        p = [norm(x) for x in ph.split()]
        hit = None
        for i in range(len(words) - len(p) + 1):
            if all(words[i + j][0].startswith(p[j]) or p[j].startswith(words[i + j][0]) and len(words[i+j][0]) > 2 for j in range(len(p))) and words[i][1] >= last - 0.01:
                hit = words[i][1]; break
        if hit is None:
            bad.append((sid, k, ph)); hit = last + 1.0
        out[sid][k] = round(hit, 2); last = hit
json.dump(out, open(os.path.join(P, 'rm', 'src', 'cues.json'), 'w'), indent=0)
print('missing:', bad)
